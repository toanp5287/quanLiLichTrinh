import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3002";

const axiosClient = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
    timeout: 5000,
    headers: {
        "Content-Type": "application/json",
    },
})

axiosClient.interceptors.request.use(
    (config) => {

        const accessToken = localStorage.getItem("accessToken")

        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => Promise.reject(error)

)

// 2. Tự động gọi /refresh-token khi Access Token hết hạn (lỗi 401)


axiosClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config

        if (
            error.response?.status === 401 &&
            !originalRequest._retry &&
            !originalRequest.url?.includes("/api/user/logout")
        ) {
            originalRequest._retry = true;
            try {
                const res = await axios.post(`${API_BASE_URL}/api/user/refresh-token`, {},
                    { withCredentials: true })

                const newAccessToken = res.data.accessToken
                localStorage.setItem("accessToken", newAccessToken);


                originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
                return axiosClient(originalRequest);


            } catch (error) {
                localStorage.removeItem("accessToken");
                window.location.href = "/login";
                return Promise.reject(error);
            }
        }
        return Promise.reject(error)
    }

)

export default axiosClient;