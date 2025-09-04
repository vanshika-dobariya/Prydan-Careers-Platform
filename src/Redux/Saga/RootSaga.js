import {all} from 'redux-saga/effects'
import watchAddApplicants from './handler/AddApplicantHandler'
import watchGetPosition from './handler/GetPositionHandler'
export default function* RootSaga(){
    yield all([watchAddApplicants() , watchGetPosition()])
}