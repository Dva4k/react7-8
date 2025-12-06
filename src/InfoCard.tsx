import styles from "./InfoCard.module.css";

type InfoCardProps = {
  title: string;
  age: number;
  isActive: boolean;
  description?: string | null;
  data: any;
  result: unknown;
  tags: string[];
  pair: [string, number];
  user: { name: string; role: string };
  value: string | number;
  status: "online" | "offline";
};

const InfoCard = ({
  title,
  age,
  isActive,
  description,
  data,
  result,
  tags,
  pair,
  user,
  value,
  status,
}: InfoCardProps) => {
  return (
    <div className={styles.card}>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.text}>Возраст: {age}</p>
      <p className={styles.text}>Активен: {isActive ? "Да" : "Нет"}</p>
      <p className={styles.text}>Описание: {description ?? "Нет описания"}</p>
      <p className={styles.text}>Дата: {String(data)}</p>
      <p className={styles.text}>Результат: {JSON.stringify(result)}</p>
      <p className={styles.text}>Теги: {tags.join(", ")}</p>
      <p className={styles.text}>Пара: {pair[0]} — {pair[1]}</p>
      <p className={styles.text}>Пользователь: {user.name} ({user.role})</p>
      <p className={styles.text}>Значение: {value}</p>
      <p className={styles.text}>Статус: {status === "online" ? "Онлайн" : "Оффлайн"}</p>
    </div>
  );
};

export default InfoCard;
