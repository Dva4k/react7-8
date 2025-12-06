import {useForm} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import * as yup from "yup";
import styles from "./MultiForm.module.css";

const sxema = yup.object({
    name: yup
    .string()
    .required("Имя обязательно!")
    .min(2, "Имя слишком короткое"),

    email: yup
    .string()
    .required("Обязательно!")
    .email("Введите почту!"),

    age: yup
    .number()
    .typeError("Возраст должен быть числом")
    .required("Обязательно")
    .min(16, "Минимум 16 лет"),

    password: yup
    .string()
    .required("Пароль обязателен")
    .min(8, "Минимум 8 символов" ),

    confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Пароли должны совпадать")
    .required("Подтвердите пароль")
});

export default function MultiForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(sxema),
  });

  const onSubmit = (data: any) => {
    console.log("Отправлено", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <h3>Регистрация</h3>

      <input placeholder="Имя" {...register("name")} />
      <p className={styles.error}>{errors.name?.message}</p>

      <input placeholder="Email" {...register("email")} />
      <p className={styles.error}>{errors.email?.message}</p>

      <input placeholder="Возраст" {...register("age")} />
      <p className={styles.error}>{errors.age?.message}</p>

      <input type="password" placeholder="Пароль" {...register("password")} />
      <p className={styles.error}>{errors.password?.message}</p>

      <input type="password" placeholder="Подтвердите пароль" {...register("confirmPassword")} />
      <p className={styles.error}>{errors.confirmPassword?.message}</p>

      <button type="submit">Создать аккаунт</button>
      
    </form>
    
  );
}