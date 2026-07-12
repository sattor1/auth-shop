import Flower from '@/src/assets/svg/flower.svg?react';
import { Title, Button } from '@ui';
import { Form } from '@/src/components/auth/Form';
import { useState, type SubmitEvent } from 'react';
import {
  LOGIN_FORM_FIELDS,
  REGISTRY_FORM_FIELDS,
} from '@/src/components/auth/AuthFormFields';
import { registration, type AuthState } from '../components/auth/authSlice';
import { useDispatch } from 'react-redux';

export function Auth() {
  const [isRegistration, setIsRegistration] = useState<boolean>(false);
  const dispatch = useDispatch();

  const registry = (data: unknown) => dispatch(registration(data as AuthState));

  const formSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    if (isRegistration) {
      registry(data);
      return;
    }
  };

  return (
    <main className="grid items-center h-full grid-cols-[1fr_1px_1fr]">
      <Flower className="mx-auto" />

      <div className="w-1 h-full bg-gray-500" />

      <div className="flex flex-col justify-center max-w-324 mx-auto w-full">
        <Title className="mb-31">
          {isRegistration ? 'Регистрация' : 'Вход'}
        </Title>

        <Form
          id="authForm"
          fields={isRegistration ? REGISTRY_FORM_FIELDS : LOGIN_FORM_FIELDS}
          submitLabel={!isRegistration ? 'Вход' : 'Зарегистрироваться'}
          className="mb-29"
          onSubmit={formSubmit}
        />

        <div className="flex flex-col justify-center text-center">
          <p>{isRegistration ? 'Есть аккаунт? ' : 'Нет аккаунта?'}</p>
          <Button isPlain onClick={() => setIsRegistration((v) => !v)}>
            {isRegistration ? 'Войти' : 'Зарегистрироваться'}
          </Button>
        </div>
      </div>
    </main>
  );
}
