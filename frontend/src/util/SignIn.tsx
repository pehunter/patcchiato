import { Button } from "@mui/material";
import { useAuth } from "react-oidc-context";

function SignIn() {
    const auth = useAuth();
    
    const [color, text] = (() => {
        if (auth.isLoading) {
            return ["warning", "Loading"]
        }
        
        if (auth.error) {
            return ["error", "Failed to sign in"]
        }
        
        if (auth.isAuthenticated) {
            return ["success", "Sign in successful"]
        }

        return ["primary", "Sign in"]
    })();

    return (
        <Button onClick={() => auth.signinRedirect()} color={color} variant="contained">
            {text}
        </Button>
    );
}

export default SignIn;