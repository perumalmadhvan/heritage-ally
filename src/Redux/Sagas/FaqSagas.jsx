import { put, takeEvery } from "redux-saga/effects";
import { createRecord, deleteRecord, getRecord, updateRecord } from "./Service/index"
import { CREATE_FAQ, CREATE_FAQ_RED,DELETE_FAQ,DELETE_FAQ_RED,GET_FAQ, GET_FAQ_RED,UPDATE_FAQ, UPDATE_FAQ_RED } from "../Constant";

function* createSaga(action) {         //worker saga
    let response = yield createRecord("faq", action.payload)
    yield put({ type: CREATE_FAQ_RED, payload: response })

}

function* getSaga(action) {         //worker saga
    let response = yield getRecord("faq")
    yield put({ type: GET_FAQ_RED, payload: response })

}

function* updateSaga(action) {         //worker saga
    yield updateRecord("faq", action.payload)
    yield put({ type: UPDATE_FAQ_RED, payload: action.payload })

}

function* deleteSaga(action) {         //worker saga
    yield deleteRecord("faq", action.payload)
    yield put({ type: DELETE_FAQ_RED, payload: action.payload })

}

export default function* FaqSagas() {
    yield takeEvery(CREATE_FAQ, createSaga)     //watcher saga
    yield takeEvery(GET_FAQ, getSaga)
    yield takeEvery(UPDATE_FAQ, updateSaga)
    yield takeEvery(DELETE_FAQ, deleteSaga)
}


