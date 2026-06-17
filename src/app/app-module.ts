import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Inicio } from './pages/inicio/inicio';
import { Padre } from './components/padre/padre';
import { FormularioHijo } from './components/formulario-hijo/formulario-hijo';
import { ListadoVotos } from './components/listado-votos/listado-votos';

@NgModule({
  declarations: [App, Inicio, Padre, FormularioHijo, ListadoVotos],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration(withEventReplay())],
  bootstrap: [App],
})
export class AppModule {}
