import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input } from '@angular/core';
import { EnviarFormulario } from '../../services/enviar-formulario';

@Component({
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private enviarFormulario = inject(EnviarFormulario)
  meuBooleano = false;
  name = "Pastilha Valda";
  idButton = "djdjdjdj";
  deveMostrarTitulo = true;
  listItems = ["item1, item2, item3"]

  @Input("name2") minhaPropsDeFora!: string;
  // recebe em um nome "name2" e transforma em outro "minhaPropsDeFora" dentro do componente

  @Output() emitindoValorName = new EventEmitter<string>();

  atualizaBooleano(valor: boolean){ //poderia por o tipo any (da match com qualquer tipo)
    this.meuBooleano = valor;
  } 

  submit(){
    this.emitindoValorName.emit(this.name);
    // emit é usado para emitir um valor para o componente pai
    this.enviarFormulario.enviaInformacaoParaBackEnd("enviando bb")
  }
}
function Output(): (target: Home, propertyKey: "emitindoValorName") => void {
  throw new Error('Function not implemented.');
}

