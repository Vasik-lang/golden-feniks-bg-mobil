const API_BASE_URL = '/api';

export type UserInfo = {
  nickname: string | null;
  email: string | null;
  avatarUrl: string | null;
  balance: string;
  invitedUsersCount: number;
  referralLink: string;
};

export const loadUserInfo = async (): Promise<UserInfo | null> => {
  const token = window.localStorage.getItem('accessToken');
  if (!token) return null;

  try {
    const response = await fetch(`${API_BASE_URL}/user-info`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as UserInfo;
  } catch (error) {
    return null;
  }
};
