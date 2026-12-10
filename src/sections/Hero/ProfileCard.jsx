import { profile } from '../../data/profile';
import styles from './ProfileCard.module.css';

const P = ({ children }) => <span className={styles.punct}>{children}</span>;
const Attr = ({ children }) => <span className={styles.attr}>{children}</span>;
const Str = ({ children }) => <span className={styles.str}>{children}</span>;
const Line = ({ children, indent }) => (
  <span className={styles.line}>
    {indent && '  '}
    {children}
  </span>
);

/** A string prop: name="value". */
const StringProp = ({ name, value }) => (
  <Line indent>
    <Attr>{name}</Attr>
    <P>=</P>
    <Str>&quot;{value}&quot;</Str>
  </Line>
);

/** An array prop: name={["a", "b"]}. */
const ListProp = ({ name, values }) => (
  <Line indent>
    <Attr>{name}</Attr>
    <P>{'={['}</P>
    {values.map((value, i) => (
      <span key={value}>
        {i > 0 && <P>, </P>}
        <Str>&quot;{value}&quot;</Str>
      </span>
    ))}
    <P>{']}'}</P>
  </Line>
);

/** Role and stack at a glance, written as a JSX element. Static and decorative. */
export default function ProfileCard() {
  return (
    <figure className={styles.card}>
      <div className={styles.bar}>
        <span className={styles.dots} aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className={styles.file}>Profile.tsx</span>
      </div>

      <pre className={styles.code} aria-hidden="true">
        <code>
          <Line>
            <P>&lt;</P>
            <span className={styles.tag}>Developer</span>
          </Line>
          <StringProp name="name" value={profile.name} />
          <StringProp name="role" value={profile.role} />
          <StringProp name="company" value="Pstar Techno Solutions" />
          <ListProp name="frontend" values={['React', 'TypeScript']} />
          <ListProp name="backend" values={['.NET 8', 'SQL Server']} />
          <StringProp name="cloud" value="AWS" />
          <Line>
            <P>/&gt;</P>
          </Line>
        </code>
      </pre>

      <figcaption className="visually-hidden">
        {profile.name}, {profile.role} at Pstar Techno Solutions. Works with React, TypeScript, .NET 8, SQL Server and
        AWS.
      </figcaption>
    </figure>
  );
}
