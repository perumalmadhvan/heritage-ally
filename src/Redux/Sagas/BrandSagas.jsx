import { put, takeEvery } from "redux-saga/effects";
import { createRecord, deleteRecord, getRecord, updateRecord } from "./Service/index"
import { CREATE_BRAND, CREATE_BRAND_RED,DELETE_BRAND,DELETE_BRAND_RED,GET_BRAND, GET_BRAND_RED,UPDATE_BRAND, UPDATE_BRAND_RED } from "../Constant";

function* createSaga(action) {         //worker saga
    let response = yield createRecord("brand", action.payload)
    yield put({ type: CREATE_BRAND_RED, payload: response })

}

function* getSaga(action) {         //worker saga
    let response = yield getRecord("brand")
    yield put({ type: GET_BRAND_RED, payload: response })

}

function* updateSaga(action) {         //worker saga
    yield updateRecord("brand", action.payload)
    yield put({ type: UPDATE_BRAND_RED, payload: action.payload })

}

function* deleteSaga(action) {         //worker saga
    yield deleteRecord("brand", action.payload)
    yield put({ type: DELETE_BRAND_RED, payload: action.payload })

}

export default function* BrandSagas() {
    yield takeEvery(CREATE_BRAND, createSaga)     //watcher saga
    yield takeEvery(GET_BRAND, getSaga)
    yield takeEvery(UPDATE_BRAND, updateSaga)
    yield takeEvery(DELETE_BRAND, deleteSaga)
}


