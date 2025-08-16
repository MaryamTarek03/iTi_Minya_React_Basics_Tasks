import { type ReactNode } from "react";

type TaskContainerProps = {
  title: string;
  children: ReactNode;
};

const TaskContainer = ({ title, children }: TaskContainerProps) => {
  return (
    <div
      style={{
        border: "2px solid #ddd",
        borderRadius: "10px",
        padding: "20px",
      }}
    >
      <h2>{title}</h2>
      {children}
    </div>
  );
};

export default TaskContainer;
