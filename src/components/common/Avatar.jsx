/** Shows a person's photo, or the first letter of their name on a coloured tile. */
export default function Avatar({ person, size, className = '', style }) {
  const cls = 'av' + (size === 'sm' ? ' sm' : '') + (className ? ' ' + className : '');
  if (person?.photo) return <img className={cls} src={person.photo} alt="" style={style} />;
  return <div className={cls} style={style} aria-hidden="true">{(person?.name || '?')[0]}</div>;
}
