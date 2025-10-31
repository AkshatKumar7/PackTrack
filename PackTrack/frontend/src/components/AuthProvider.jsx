import { axiosInstance } from "../lib/axios.js";
import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import LoadingSpinner from "./LoadingSpinner";
import { useItemsStore } from "../stores/itemsStore.js";

const updateApiToken = (token ) => {
	if (token) axiosInstance.defaults.headers.common["Authorization"] = `Bearer ${token}`;
	else delete axiosInstance.defaults.headers.common["Authorization"];
};

const AuthProvider = ({ children } ) => {
	const { getToken, userId } = useAuth();
	const [loading, setLoading] = useState(true);
	const {setIsSignedIn} = useItemsStore();

	useEffect(() => {
		const initAuth = async () => {
			try {
				const token = await getToken();
				if (token){
					setIsSignedIn(true);
				}
				updateApiToken(token);
			} catch (error) {
				updateApiToken(null);
				console.log("Error in auth provider", error);
			} finally {
				setLoading(false);
			}
		};

		initAuth();

	}, [getToken, userId]);

	if (loading)
		return (
			<LoadingSpinner/>
		);

	return <>{children}</>;
};
export default AuthProvider;