import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { Header } from "./components/header/header";
import { WidgetShell } from "./components/widget-shell/widget-shell";
import { Modal } from "./components/modal/modal";
import { LoadingSpinner } from "./components/loading-spinner/loading-spinner";
import { ErrorState } from "./components/error-state/error-state";

@NgModule({
    declarations:[
        Header,
        WidgetShell,
        Modal,
        LoadingSpinner,
        ErrorState
    ],
    imports:[
        CommonModule
    ],
    exports:[
        Header,
        WidgetShell,
        Modal,
        LoadingSpinner,
        ErrorState
    ]
})
export class SharedModule {}
