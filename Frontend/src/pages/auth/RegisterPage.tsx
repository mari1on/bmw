import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from '@/src/app/providers/AuthProvider';
import { Badge } from '@/src/components/atoms/Badge';
import { Button } from '@/src/components/atoms/Button';
import { Input } from '@/src/components/atoms/Input';
import { FormField } from '@/src/components/molecules/FormField';
import { registerSchema, type RegisterFormValues } from '@/src/schemas/authSchema';
import { isPreviewModeEnabled } from '@/src/services/api/gatewayConfig';
import { UserRole } from '@/src/types/auth';
import { extractApiErrorMessage } from '@/src/utils/apiError';

interface LocationState {
  from?: string;
}

export function RegisterPage() {
  const { registerCustomer, isLoading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState | null;
  const previewAvailable = isPreviewModeEnabled();
  const [registerError, setRegisterError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      acceptTerms: false,
    },
  });

  const navigateAfterRegistration = () => {
    if (state?.from && state.from !== '/login' && state.from !== '/register') {
      navigate(state.from, { replace: true });
      return;
    }
    navigate('/vehicles', { replace: true });
  };

  const onSubmit = async (values: RegisterFormValues) => {
    setRegisterError(null);
    try {
      const createdUser = await registerCustomer({
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        password: values.password,
        acceptTerms: values.acceptTerms,
      });
      toast.success(
        `Welcome, ${createdUser.firstName}! Your customer account is ready.`
      );
      navigateAfterRegistration();
    } catch (error) {
      setRegisterError(extractApiErrorMessage(error));
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#2B7DE9]/30 bg-[#1C69D4]/10 px-3 py-1 text-xs font-medium text-[#7AB3FF]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Secure authentication powered by Keycloak</span>
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">
          Create your BMW account
        </h1>
        <p className="text-sm text-muted-foreground">
          {previewAvailable
            ? 'Preview mode is active: creating an account initializes a local customer session without sending credentials to Keycloak.'
            : 'Register as a BMW customer to manage reservations, your virtual garage, and service requests.'}
        </p>
      </div>

      {registerError ? (
        <div
          role="alert"
          className="rounded-md border border-red-500/35 bg-red-500/15 px-4 py-3 text-xs text-red-300"
        >
          {registerError}
        </div>
      ) : null}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <FormField
            id="register-first-name"
            label="First name"
            required
            error={errors.firstName?.message}
          >
            <Input
              id="register-first-name"
              type="text"
              autoComplete="given-name"
              placeholder="Lukas"
              {...register('firstName')}
            />
          </FormField>

          <FormField
            id="register-last-name"
            label="Last name"
            required
            error={errors.lastName?.message}
          >
            <Input
              id="register-last-name"
              type="text"
              autoComplete="family-name"
              placeholder="Weber"
              {...register('lastName')}
            />
          </FormField>
        </div>

        <FormField
          id="register-email"
          label="Email"
          required
          error={errors.email?.message}
        >
          <Input
            id="register-email"
            type="email"
            autoComplete="email"
            placeholder="name@example.com"
            {...register('email')}
          />
        </FormField>

        <FormField
          id="register-password"
          label="Password"
          required
          hint="Minimum 8 characters"
          error={errors.password?.message}
        >
          <Input
            id="register-password"
            type="password"
            autoComplete="new-password"
            placeholder="Create a password"
            {...register('password')}
          />
        </FormField>

        <FormField
          id="register-confirm-password"
          label="Confirm password"
          required
          error={errors.confirmPassword?.message}
        >
          <Input
            id="register-confirm-password"
            type="password"
            autoComplete="new-password"
            placeholder="Re-enter your password"
            {...register('confirmPassword')}
          />
        </FormField>

        <div className="space-y-1.5">
          <label
            htmlFor="register-accept-terms"
            className="flex cursor-pointer items-start gap-2.5 text-sm text-muted-foreground"
          >
            <input
              id="register-accept-terms"
              type="checkbox"
              className="mt-0.5 h-4 w-4 shrink-0 rounded border border-input bg-background accent-[#1C69D4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1C69D4]"
              {...register('acceptTerms')}
            />
            <span>
              Accept terms and conditions <span className="text-[#DC2626]">*</span>
            </span>
          </label>
          {errors.acceptTerms?.message ? (
            <p className="text-xs text-[#DC2626]" role="alert">
              {errors.acceptTerms.message}
            </p>
          ) : null}
        </div>

        <div className="flex items-center justify-between rounded-md border border-border bg-secondary/40 px-3.5 py-2.5 text-xs">
          <span className="text-muted-foreground">Role assigned automatically:</span>
          <Badge variant="primary">{UserRole.CUSTOMER}</Badge>
        </div>

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? 'Creating account...' : 'Create customer account'}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{' '}
        <Link
          to="/login"
          state={state}
          className="font-medium text-[#6EA8FE] transition-colors hover:underline"
        >
          Sign In
        </Link>
      </p>
    </div>
  );
}
