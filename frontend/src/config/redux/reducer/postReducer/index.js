const initialState = {
    user : [],
    isError: false,
    isSuccess: false,
    isLoading: false,
    loggedIn: false,
    message: "",
    profileFetched: false,
    connections : [],
    connectionRequests : [],
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        reset: () => initialState,
        handleLoginUser: (state) => {
            state.message = "hello"
        }
    },
    extraReducers: (builder) => {
     builder
     .addCase(loginUser.pending, (state)  => {
        state.isLoading = true;
        state.message = "KNOCKING ON THE DOORS OF THE SERVER";
     })
        .addCase(loginUser.fulfilled, (state, action) => {
            state.isLoading = false;
            state.isSuccess = true;
            state.message = "Logged in Sucessfully";
        })
    }
});
