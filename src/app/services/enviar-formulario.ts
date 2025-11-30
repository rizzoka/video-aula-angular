import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EnviarFormulario {
  enviaInformacaoParaBackEnd(info: string){
    console.log("enviando para o back end")
  }
}
