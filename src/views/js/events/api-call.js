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

    static put = async function (URL, data) {
        return fetch(URL, {
            method: 'PUT',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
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

