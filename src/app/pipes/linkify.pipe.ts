import { Pipe, PipeTransform } from '@angular/core';



@Pipe({ name: 'linkify' })
export class LinkifyPipe implements PipeTransform {
  transform(link: string): string {
    return this.linkify(link);
  }
  anchors: string[] = []
  private linkify(plainText): string {
    let replacedText;

    // Masking <a> tags already in string
    replacedText = this.maskLink(plainText)

    //URLs starting with http://, https://, or ftp://
    let replacePattern1 = /(\b(https?|ftp):\/\/[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|])/gim;
    replacedText = replacedText.replace(replacePattern1, '<a href="$1" target="_blank">$1</a>');

    //URLs starting with "www." (without // before it, or it'd re-link the ones done above).
    let replacePattern2 = /(^|[^\/])(www\.[-A-Z0-9+&@#\/%?=~_|!:,.;]*[-A-Z0-9+&@#\/%=~_|](\b|$))/gim;
    replacedText = replacedText.replace(replacePattern2, '$1<a href="http://$2" target="_blank">$2</a>');

    //Change email addresses to mailto:: links.
    let replacePattern3 = /(([a-zA-Z0-9\-\_\.])+@[a-zA-Z\_]+?(\.[a-zA-Z]{2,6})+)/gim;
    replacedText = replacedText.replace(replacePattern3, '<a href="mailto:$1">$1</a>');

    // Unmasking <a> tags already in string
    replacedText = this.unMaskLink(replacedText)

    return replacedText;
  }

  maskLink(text) {
    let aPattern = /<a\b[^>]*>.*?<\/a>/gim;
    this.anchors = text.match(aPattern);
    this.anchors && this.anchors.forEach((anchor, i) => {
      text = text.replace(anchor, getMaskId('LINK', i));
    });
    return text
  }

  unMaskLink(text) {
    this.anchors && this.anchors.forEach((anchor, i) => {
      text = text.replace(getMaskId('LINK', i), anchor);
    });
    return text
  }

}

function getMaskId(name: string, i: number) {
  return `@MCT-${name}[${i}]`;
}