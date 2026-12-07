'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	trackParcel: { path: "/rest/parcel_tracking", method: "POST" },
};

/** 택배 배송조회 */
function trackParcel(input, options) {
	return request(OPS.trackParcel, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		trackParcel: bind(trackParcel),
	};
}

module.exports = trackParcel;
module.exports.default = trackParcel;
Object.assign(module.exports, { trackParcel, createClient, ApickError });
