import { setToken } from "./slice";
import { api } from "store/api";

const extendedApi = api.injectEndpoints({
  endpoints: (build) => ({
    login: build.mutation({
      query: (props) => ({
        url: "/auth/admin-login",
        method: "POST",
        body: {
          email: props.email,
          password: props.password,
        },
      }),
      async onQueryStarted(_queryArgument, mutationLifeCycleApi) {
        const response = await mutationLifeCycleApi.queryFulfilled;

        mutationLifeCycleApi.dispatch(
          setToken({ token: response.data.data.accessToken })
        );
      },
    }),
  }),
});

export const { useLoginMutation } = extendedApi;
export default extendedApi;
