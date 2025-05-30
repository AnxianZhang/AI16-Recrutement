export class ApiCall {
    static get = async function (URL, contentType = 'application/json') {
        const headers = { 'Accept': 'application/json' };

        if (contentType) {
            headers['Content-Type'] = contentType;
        }

        return fetch(URL, {
            method: 'GET',
            headers,
        });
    }

    static post = async function (URL, data, contentType = 'application/json') {
        const headers = { 'Accept': 'application/json' };

        if (contentType) {
            headers['Content-Type'] = contentType;
        }

        const body = contentType === 'application/json' ? JSON.stringify(data) : data;

        return fetch(URL, {
            method: 'POST',
            headers,
            body
        });
    }

    static delete = async function (URL) {
        return fetch(URL, {
            method: 'DELETE',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
        });
    }
}

