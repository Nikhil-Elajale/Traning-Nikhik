import { Pipe, PipeTransform } from '@angular/core';



@Pipe({
  name: 'lowercaseTrunk'
})
export class LowercaseTrunkPipe implements PipeTransform {

  transform(value: string, ...args: string[]): string {
    if (!value) {
      return value
    }
    let str:string=value.substring(0, 4).toLowerCase();
    return str + value.substring(4,value.length);
  }
  

}
