import { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { IComment } from "./CommentList";
import axios from "axios";
import { ThemeContext } from "../App";

const CommentDetails = () => {
  // 3. (Для динамической маршрутизации)
  // Получаем информацию о параметре, который меняется в зависимости от id комментария
  const { commentId } = useParams<{ commentId: string }>();

  const [comment, setComment] = useState<IComment | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");


  // 3. Получение значение из контекста
    const { theme } = useContext(ThemeContext);
    const isDark = theme === "dark";

  useEffect(() => {
    axios
      .get<IComment>(
        `https://jsonplaceholder.typicode.com/comments/${commentId}`
      )
      .then((res) => res.data)
      .then((data) => {
        setComment(data);
        // setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        // setLoading(false);
      })
      .finally(() => setLoading(false));
  }, [commentId]);

  if (!comment) {
    return <div className="container mt-4">Комментарий не найден</div>;
  }

  return (
    <div className="container mt-4">
      <h2>Детальная информация о комментарии</h2>
      <div className={`card h-100 shadow-sm ${
          isDark ? "bg-dark text-light" : "bg-light text-dark"
        }`}>
        <div className="card-body">
          <h4 className="card-title">
            <strong>Комментарий к посту под номером: </strong>
            {comment.postId}
          </h4>
          <h4 className="card-title">
            <strong>Комментарий под номером: </strong>
            {comment.id}
          </h4>
          <h6 className="card-subtitle mb-2">@{comment.name}</h6>
          <p className="card-text">
            <strong>Email:</strong> {comment.email}
          </p>
          <p className="card-text">
            <strong>Comment:</strong> {comment.body}
          </p>
          {/* 4. Добавляем возможность для пользователя перейти на соответствующий маршрут (/comments) */}
          <Link to="/comments" className="btn btn-secondary btn-sm">
            Вернуться назад к списку комментариев
          </Link>
        </div>
      </div>
      <div>
        {loading && (
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        )}
      </div>
      <div>{error && <>Ошибка при загрузке данных: {error}</>}</div>
    </div>
  );
};

export default CommentDetails;
