'use client';
import Button from '@/components/ui/button';
import Input from '@/components/ui/input';
import { Modal } from '@/components/ui/modal';
import { useRouter } from 'next/navigation';
import { FC, useEffect, useState } from 'react';
import CroosIcon from '@/assets/icons/system/cross.svg';
import { login } from '@/services/auth';
import { useUserInfoContext } from '@/contexts/userContext';

export const AuthScreen: FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [formError, setFormError] = useState('');
  const [isForgotPasswordModal, setForgotPasswordModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { push } = useRouter();
  const { reloadUserInfo } = useUserInfoContext();

  const handleClickRegistration = () => {
    push('/register');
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
    if (error) return;

    if (!password) {
      setFormError('Введите пароль');
      return;
    }

    setIsSubmitting(true);
    try {
      await login(email, password);
      await reloadUserInfo();
      push('/home');
    } catch {
      setFormError('Ошибка авторизации');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className='flex flex-col gap-5 max-w-[636px] mx-auto max-small-mobile:mt-[65px] max-small-mobile:gap-[17px]'>
      <h1 className='text-[#EAD095] font-semibold text-[72px] text-center max-small-mobile:text-[40px]'>
        Вход
      </h1>
      <div className='px-4 py-3 '>
        <Input
          label='Email'
          value={email}
          onChange={handleEmailChange}
          containerClassName='mb-3'
          error={emailError}
        />
        <Input
          label='Пароль'
          type='password'
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          containerClassName='mt-[14px] mb-3'
        />
        {formError && <p className='text-red-500 text-sm mt-1'>{formError}</p>}
        <Button
          className='w-full mt-5 mb-6'
          onClick={handleSubmit}
          disabled={!!emailError || isSubmitting}
        >
          {isSubmitting ? 'Входим...' : 'Войти'}
        </Button>
        <p
          onClick={() => setForgotPasswordModal(true)}
          className='text-white underline text-center cursor-pointer'
        >
          Забыли пароль?
        </p>
        <p className='text-white text-center mt-3.5'>
          У вас еще нет аккаунта?{' '}
          <span className='text-white cursor-pointer underline' onClick={handleClickRegistration}>
            Зарегистрируйтесь
          </span>
        </p>
        {isForgotPasswordModal && (
          <Modal>
            <div className='rounded-sm bg-[#F7EED8] pt-6 pb-6 pl-6 max-w-[344px] mx-4 border border-[#EAD095]'>
              <div className='flex items-center'>
                <div className='flex flex-col gap-4 max-w-[300px] mr-4'>
                  <span className=' font-bold text-[20px] text-black'>Восстановление пароля</span>
                  <Input className='text-black' placeholder='Введите ваш email'></Input>
                  <p className='text-black'>Мы отправим вам ссылку на сброс на указанный Email</p>
                  <Button className='w-[130px]'>Отправить</Button>
                </div>
                <CroosIcon
                  onClick={() => setForgotPasswordModal(false)}
                  width={20}
                  height={20}
                  className='mr-4 cursor-pointer text-black'
                />
              </div>
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
};
