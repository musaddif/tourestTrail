import { useEffect } from 'react';
import { Linking } from 'react-native';
import { supabase } from "../../App/Config/supabase";

const useDeepLinking = () => {
    useEffect(() => {
        // Handle app already opened from a deep link
        const handleInitialUrl = async () => {
            const url = await Linking.getInitialURL();

            if (url) {
                console.log('Initial URL:', url);

                await supabase.auth.exchangeCodeForSession(url);
            }
        };

        handleInitialUrl();

        // Handle deep links while app is running
        const subscription = Linking.addEventListener('url', async ({ url }) => {
            console.log('Deep Link:', url);

            await supabase.auth.exchangeCodeForSession(url);
        });

        return () => {
            subscription.remove();
        };
    }, []);
};

export default useDeepLinking;