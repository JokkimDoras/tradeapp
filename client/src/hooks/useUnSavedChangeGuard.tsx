import { useCallback } from "react";
import { useBeforeUnload, useBlocker } from "react-router";


function useUnSavedChangeGuard({ isDirty }: TProps) {

    const blocker = useBlocker(({ currentLocation, nextLocation }) => {
        return currentLocation.pathname !== nextLocation.pathname && isDirty;
    });
    const state = blocker.state
    const isBlocked = blocker.state === "blocked"

    const proceed = () => {
        if (blocker.state === "blocked") return blocker.proceed()
    }

    const reset = () => {
        if (blocker.state === "blocked") return blocker.reset()
    }

    useBeforeUnload(
        useCallback(
            (event) => {
                if (!isDirty) return;

                event.preventDefault();
                event.returnValue = "";
            },
            [isDirty]
        )
    );
    return {
        state,
        isBlocked,
        proceed,
        reset
    }


}

export default useUnSavedChangeGuard


type TProps = {
    isDirty: boolean
}