import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { StoreModule } from '@ngrx/store';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { InicioComponent } from './pages/inicio/inicio.component';
import { PadreComponent } from './components/padre/padre.component';
import { FormularioHijoComponent } from './components/formulario-hijo/formulario-hijo.component';
import { ListadoVotosComponent } from './components/listado-votos/listado-votos.component';

import { votosReducer } from './store/votos.reducer';

@NgModule({
  declarations: [
    AppComponent,
    InicioComponent,
    PadreComponent,
    FormularioHijoComponent,
    ListadoVotosComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    StoreModule.forRoot({ votos: votosReducer })
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }