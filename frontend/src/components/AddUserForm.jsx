import { useState } from 'react';
import { useCreateUser } from '../hooks/useCreateUser.jsx';
import { Button } from './ui/Button.jsx';

export default function AddUserForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const { mutate, isPending, isError, error } = useCreateUser();

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate(
      { name, email },
      { onSuccess: () => { setName(''); setEmail(''); } }
    );
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2">
      <input
        className="rounded-card border border-line px-3 py-2"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        required
      />
      <input
        className="rounded-card border border-line px-3 py-2"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
      />
      <Button type="submit" disabled={isPending}>
        {isPending ? 'Adding…' : 'Add user'}
      </Button>
      {isError && <p role="alert" className="w-full">Failed: {error.message}</p>}
    </form>
  );
}