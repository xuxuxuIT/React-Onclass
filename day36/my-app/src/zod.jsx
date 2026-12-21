import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "./schema";

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data) => {
    console.log(data);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label>Email:</label>
        <input type="text" {...register("email")} />
        <p>{errors.email?.message}</p>
      </div>

      <div>
        <label>Password:</label>
        <input type="password" {...register("password")} />
        <p>{errors.password?.message}</p>
      </div>

      <div>
        <label>Age:</label>
        <input type="number" {...register("age", { valueAsNumber: true })} />
        <p>{errors.age?.message}</p>
      </div>

      <button type="submit">Register</button>
      <button type="button" onClick={() => reset()}>
        Reset
      </button>
    </form>
  );
}
