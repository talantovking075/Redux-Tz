import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchUsers } from '../features/users/UserSlice';

const UserExplorer = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (loading) return <p>Yuklanmoqda...</p>;
  if (error) return <p style={{ color: 'red' }}>Xato: {error}</p>;

  return (
    <div>
      <h3>Foydalanuvchilar (API)</h3>
      <ul>
        {data.slice(0, 5).map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default UserExplorer;