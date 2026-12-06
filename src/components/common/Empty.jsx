import Icon from './Icon';
export default function Empty({ icon = 'users', children }) {
  return <div className="empty"><Icon name={icon} />{children}</div>;
}
