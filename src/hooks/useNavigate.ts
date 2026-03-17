export function useNavigate() {
  return (path: string) => {
    window.location.hash = path;
  };
}

export function useParams() {
  const hash = window.location.hash;
  const parts = hash.split('/');
  return {
    id: parts[parts.length - 1] || null,
  };
}
