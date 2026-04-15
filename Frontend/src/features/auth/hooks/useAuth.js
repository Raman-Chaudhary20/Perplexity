import { useDispatch } from "react-redux";
import { setUser, setLoading, setError } from "../app.slice.js";
import { register, login, getMe } from "../services/auth.api.js";

export const useAuth = () => {
  const dispatch = useDispatch();

  const handleRegister = async (username, email, password) => {
    dispatch(setLoading(true));
    try {
      const data = await register(username, email, password);
      dispatch(setUser(data.user));
    } catch (error) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleLogin = async (email, password) => {
    dispatch(setLoading(true));
    try {
      const data = await login(email, password);
      dispatch(setUser(data.user));
    } catch (error) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleGetMe = async () => {
    dispatch(setLoading(true));
    try {
      const data = await getMe();
      dispatch(setUser(data.user));
    } catch (error) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

  return { handleRegister, handleLogin, handleGetMe };
};
