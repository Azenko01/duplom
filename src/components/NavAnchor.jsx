import { useLocation, useNavigate } from 'react-router-dom';

/**
 * In-app navigation that scrolls to section on Home, or navigates to `/#id` from other routes.
 */
export function NavAnchor({ id, className, children, onClick, ...rest }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <a
      href={`/#${id}`}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
        if (pathname !== '/') {
          navigate(`/#${id}`);
          window.requestAnimationFrame(() => {
            window.setTimeout(() => {
              document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 80);
          });
        } else {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
