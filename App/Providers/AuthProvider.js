import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { supabase } from '../Config/supabase';
import { getUserProfile } from '../../RTK/authThunk/authThunk';
import { setAuthState, clearAuthState } from '../../RTK/authSlice/authSlice';

const AuthProvider = ({ children }) => {
    const dispatch = useDispatch();

    useEffect(() => {
        const initializeAuth = async () => {
            const {
                data: { session },
            } = await supabase.auth.getSession();

            if (session?.user) {
                const profileResult = await dispatch(getUserProfile(session.user.id));

                if (getUserProfile.fulfilled.match(profileResult)) {
                    dispatch(
                        setAuthState({
                            user: session.user,
                            profile: profileResult.payload,
                        }),
                    );
                } else {
                    dispatch(clearAuthState());
                }
            } else {
                dispatch(clearAuthState());
            }
        };

        initializeAuth();

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange(async (event, session) => {
            console.log('Supabase Auth Event:', event);

            if (session?.user) {
                const profileResult = await dispatch(getUserProfile(session.user.id));

                if (getUserProfile.fulfilled.match(profileResult)) {
                    dispatch(
                        setAuthState({
                            user: session.user,
                            profile: profileResult.payload,
                        }),
                    );
                }
            } else {
                dispatch(clearAuthState());
            }
        });

        return () => {
            subscription.unsubscribe();
        };
    }, [dispatch]);

    return children;
};

export default AuthProvider;