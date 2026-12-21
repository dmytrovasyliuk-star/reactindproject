import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { submitCartOrder } from '../api/productsApi';
import { useCart } from '../context/CartContext';

const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, 'Введіть ім’я та прізвище (мінімум 2 символи)'),
  email: z.string().trim().email('Введіть коректну електронну адресу'),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{10,18}$/, 'Введіть коректний номер телефону (10–18 символів)'),
  city: z.string().trim().min(2, 'Вкажіть місто доставки'),
  address: z.string().trim().min(5, 'Вкажіть вулицю, будинок або номер відділення'),
  paymentMethod: z.enum(['card', 'cash']),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export function CheckoutForm() {
  const { items, clearCart, setLastOrder } = useCart();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      city: '',
      address: '',
      paymentMethod: 'card',
    },
  });

  async function onSubmit(values: CheckoutFormData) {
    setServerError(null);
    try {
      const apiResponse = await submitCartOrder(items);
      setLastOrder({
        apiCartId: apiResponse.id,
        total: apiResponse.total,
        discountedTotal: apiResponse.discountedTotal,
        totalQuantity: apiResponse.totalQuantity,
        customer: values,
        createdAt: new Date().toLocaleString('uk-UA'),
      });
      clearCart();
      reset();
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Не вдалося оформити замовлення. Спробуйте ще раз пізніше.';
      setServerError(message);
    }
  }

  return (
    <section className="checkout-card" aria-labelledby="checkout-heading">
      <h2 id="checkout-heading" className="section-title">
        Оформлення замовлення
      </h2>

      {serverError && (
        <div className="form-alert form-alert-error" role="alert">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="checkout-form">
        <div className="form-group">
          <label htmlFor="fullName" className="form-label">
            Прізвище та ім’я
          </label>
          <input
            id="fullName"
            type="text"
            className="form-input"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            {...register('fullName')}
          />
          {errors.fullName && (
            <p id="fullName-error" className="field-error" role="alert">
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email" className="form-label">
              Електронна пошта
            </label>
            <input
              id="email"
              type="email"
              className="form-input"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              {...register('email')}
            />
            {errors.email && (
              <p id="email-error" className="field-error" role="alert">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="phone" className="form-label">
              Телефон
            </label>
            <input
              id="phone"
              type="tel"
              placeholder="+380671234567"
              className="form-input"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              {...register('phone')}
            />
            {errors.phone && (
              <p id="phone-error" className="field-error" role="alert">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="city" className="form-label">
              Місто
            </label>
            <input
              id="city"
              type="text"
              className="form-input"
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? 'city-error' : undefined}
              {...register('city')}
            />
            {errors.city && (
              <p id="city-error" className="field-error" role="alert">
                {errors.city.message}
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="address" className="form-label">
              Адреса доставки
            </label>
            <input
              id="address"
              type="text"
              className="form-input"
              aria-invalid={Boolean(errors.address)}
              aria-describedby={errors.address ? 'address-error' : undefined}
              {...register('address')}
            />
            {errors.address && (
              <p id="address-error" className="field-error" role="alert">
                {errors.address.message}
              </p>
            )}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="paymentMethod" className="form-label">
            Спосіб оплати
          </label>
          <select
            id="paymentMethod"
            className="form-select"
            aria-invalid={Boolean(errors.paymentMethod)}
            aria-describedby={errors.paymentMethod ? 'paymentMethod-error' : undefined}
            {...register('paymentMethod')}
          >
            <option value="card">Оплата карткою онлайн</option>
            <option value="cash">Оплата при отриманні</option>
          </select>
          {errors.paymentMethod && (
            <p id="paymentMethod-error" className="field-error" role="alert">
              {errors.paymentMethod.message}
            </p>
          )}
        </div>

        <button type="submit" className="btn btn-primary btn-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 size={18} className="spin" aria-hidden="true" />
              <span>Надсилання замовлення...</span>
            </>
          ) : (
            <>
              <CheckCircle2 size={18} aria-hidden="true" />
              <span>Підтвердити замовлення</span>
            </>
          )}
        </button>
      </form>
    </section>
  );
}
