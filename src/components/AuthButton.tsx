type Props = {
  loading: boolean;
  label: string;
  onClick: () => void;
};

export default function AuthButton({ loading, label, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      disabled={loading}
      className="w-full bg-black text-white cursor-pointer p-2 mt-2 rounded"
    >
      {loading ? "Please wait..." : label}
    </button>
  );
}
