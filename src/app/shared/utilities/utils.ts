import { environment } from 'environments/environment';
import * as _ from 'underscore';

const rootUrl = environment.apiHost
const CDNUrl = environment.cdnHost
export function joinName(user) {
    if (_.isEmpty(user) || _.isUndefined(user)) return ''
    let firstName = _.isEmpty(user.firstName) ? "" : user.firstName.trim()
    let lastName = _.isEmpty(user.lastName) ? "" : user.lastName.trim()
    return `${firstName} ${lastName}`
}

export function getName(obj) {
    if (_.isEmpty(obj)) {
        return ""
    }
    if (obj.athlete) {
        return joinName(obj.athlete[0]);
    }
    else if (obj.athleteId) {
        return joinName(obj.athleteId[0]);
    }
    else if (obj.coach) {
        return joinName(obj.coach[0]);
    }
    else if (obj.userId) {
        return joinName(obj.userId[0]);
    }
    else if (obj.user) {
        return joinName(obj.user[0]);
    }
    else return joinName(obj);
}

export function extractTextValueFromKeyXML(node, key) {
    if (node) {
        let value = node.getAttribute(key)
        if (value) return value
        let elements = node.getElementsByTagName(key)
        if (elements.length > 0) return Strophe.getText(elements[0])
    }
    return ''
}

export function getImageUrl(picId: string): string {
    return `${rootUrl}file/${picId}?authorization=${localStorage.getItem('authorization')}&docType=USER`
}

//CDN url for videos
export function getCDNUrl(picId: string): string {
    return `${CDNUrl}videos/${picId}`
}
