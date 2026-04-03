import Email from '@auth/core/providers/email';
import { useAuthActions } from '@convex-dev/auth/react'
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { z } from 'zod'
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { se } from 'date-fns/locale';

const signInSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long")
})

const signUpSchema = z.object({
    firstName: z.string().min(2, "First name is required"),
    lastName: z.string().min(2, "Last name is required"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long"),
})

type SignInData = z.infer<typeof signInSchema>
type SignUpData = z.infer<typeof signUpSchema>

export const useAuth = () => {
    const { signIn, signOut } = useAuthActions()
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const singInForm = useForm<SignInData>({
        resolver: zodResolver(signInSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    const signUpForm = useForm<SignUpData>({
        resolver: zodResolver(signUpSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            email: '',
            password: '',
        },
    });


    const handleSignIn = async (data: SignInData) => {
        setIsLoading(true);
        try {
            await signIn("password", {
                email: data.email,
                password: data.password,
                flow: "signin",
            })
            router.push("/dashboard")
        } catch (error) {
            console.error('Error signing in:', error)
            singInForm.setError("password", { message: "Invalid email or password" })
        } finally {
            setIsLoading(false);
        }
        setIsLoading(false);
    };
    const handleSignUP = async (data: SignUpData) => {
        setIsLoading(true);
        try {
            await signIn("password", {
                email: data.email,
                password: data.password,
                name: `${data.firstName} ${data.lastName}`,
                flow: "signup",
            })
            router.push("/dashboard")
        } catch (error){
            console.error('Error creating account:',error)
            signUpForm.setError("root", { message: "Failed to create account, Email already in use" })   
        } finally{
                setIsLoading(false);
        }
        setIsLoading(false);
    };
    const handleSignOut = async () => {
        setIsLoading(true);
        try{
        await signOut();
        router.push("/auth/sign-in")
        }catch(error){
            console.error('Error signing out:', error)
        }
        setIsLoading(false);
    };

    return {
        singInForm,
        signUpForm,
        handleSignIn,
        handleSignUP,
        handleSignOut,
        isLoading
    }

} 