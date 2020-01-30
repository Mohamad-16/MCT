import { Pipe, PipeTransform } from '@angular/core';
@Pipe({
  name: 'filter'
})
export class FilterPipe implements PipeTransform {
  transform(items: any[], searchText: string,key:string): any[] {
    //console.log('key',key);
    if (!items) return [];
    if (!searchText) return items;
    searchText = searchText.toLowerCase();
    return items.filter(obj => {
      var Keys = Object.keys(obj);
        return obj[key].toLowerCase().includes(searchText);
    });
  }
}
