'use client';
import { FeniksModal } from '@/components/feniks-modal';
import Button from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import Input from '@/components/ui/input';
import { register } from '@/services/auth';
import { useRouter } from 'next/navigation';
import { FC, useState } from 'react';
import { useUserInfoContext } from '@/contexts/userContext';

export const RegScreen: FC = () => {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('')
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [formError, setFormError] = useState('');
  const [showRegModal, setShowRegModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasAgreement, setHasAgreement] = useState(false)

  const { push } = useRouter();
  const { reloadUserInfo } = useUserInfoContext();

  const handleClickAuth = () => {
    push('/auth');
  };

  const validateEmail = (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) return 'Введите email';
    if (!emailRegex.test(value)) return 'Некорректный формат email';
    return '';
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    const error = validateEmail(value);
    setEmailError(error);
  };

  const handleSubmit = async () => {
    const error = validateEmail(email);
    setEmailError(error);
    setFormError('');
    setShowErrorModal(false);
    if (error) return;

    if (!password || password.length < 6) {
      setFormError('Пароль не указан или короче 6 символов');
      return;
    }

    if (!hasAgreement) {
      setFormError('Нужно согласие на обработку персональных данных');
      return
    }

    setIsSubmitting(true);
    try {
      await register({
        email,
        password,
        username: name
      });
      await reloadUserInfo();
      push('/home');
    } catch {
      setFormError('Ошибка регистрации');
      setShowErrorModal(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='flex flex-col gap-5 max-w-[636px] mx-auto max-small-mobile:mt-[65px] max-small-mobile:gap-[17px]'>
      <h1 className='text-[#EAD095] font-semibold text-[72px] text-center max-small-mobile:text-[40px]'>
        Регистрация
      </h1>
      <div className='px-4 py-3'>
        <Input
          label='Email'
          value={email}
          onChange={handleEmailChange}
          containerClassName='mb-3'
          error={emailError}
        />
         <Input
          label='Ваше Имя'
          value={name}
          onChange={(e) => setName(e.target.value)}
          containerClassName='mt-[14px] mb-3'
        />
        <Input
          label='Пароль'
          type='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          containerClassName='mt-[14px] mb-3'
        />
        <Checkbox
          label='Согласен с политикой обработки персональных данных'
          variant='primary'
          size='sm'
          onClick={() => setHasAgreement((prev) => !prev)}
        />
        {formError && <p className='text-red-500 text-sm mt-1'>{formError}</p>}
        <Button
          className='w-full mt-5 mb-6'
          onClick={handleSubmit}
          disabled={!!emailError || isSubmitting}
        >
          {isSubmitting ? 'Регистрируем...' : 'Зарегистрироваться'}
        </Button>
        <p className='text-center text-white'>
          У вас уже есть аккаунт?{' '}
          <span className='cursor-pointer underline' onClick={handleClickAuth}>
            Войдите
          </span>
        </p>
        {showRegModal && (
          <FeniksModal title='Регистрация прошла успешно' close={() => setShowRegModal(false)} />
        )}
        {showErrorModal && (
          <FeniksModal
            title='Такой аккаунт уже существует'
            subtitle='Войдите в него или воспользуйтесь другим email'
            close={() => setShowErrorModal(false)}
          />
        )}
      </div>
    </div>
  );
};
