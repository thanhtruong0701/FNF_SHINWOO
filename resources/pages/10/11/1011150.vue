<template>
    <v-container fluid class="px-0 pt-0" v-resize="onResize">
        <v-row>
            <v-col cols='12'>
                <v-card class="mx-2">
                    <v-row>
                        <v-col cols='12' lg='6'>
                            <v-row no-gutters>
                                <BaseButton btn_type="default" icon_type="hide_search_panel" :btn_text="$t('hide_search_panel')" v-if="search_yn" mdi-icon="mdi-backburger" @onclick="search_yn=!search_yn" />
                                <BaseButton btn_type="default" icon_type="show_search_panel" :btn_text="$t('show_search_panel')" v-else mdi-icon="mdi-forwardburger" @onclick="search_yn=!search_yn" />
                                <v-spacer></v-spacer>
                            </v-row>
                        </v-col>
                        <v-col cols='12' lg='6' align='right'>
                            <v-row no-gutters>
                                <v-spacer></v-spacer>
                                <BaseButton btn_type="default" icon_type="reset" :btn_text="$t('reset')" @onclick="onProcessConfirm('RESET', onReset)" v-bind:disabled.sync="isProcessing" />
                                <BaseButton btn_type="default" icon_type="save" :btn_text="$t('save')" @onclick="onProcessConfirm('SAVE', onSave)" v-bind:disabled.sync="isProcessing" />
                                <!-- <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')" @onclick="onProcessConfirm('DELETE')" v-bind:disabled.sync="isProcessing" /> -->
                            </v-row>
                        </v-col>
                    </v-row>
                </v-card>
            </v-col>
        </v-row>

        <v-form lazy-validation ref="entryForm" v-model="formIsValid">
            <v-row no-gutters>
                <v-col cols='12' lg='2' v-show='search_yn' class='mb-0 pb-0'>
                    <v-card height="100%" class='mr-1 px-1' color="#def6ff">
                        <v-row no-gutters>
                            <v-col cols='12' class="py-1">
                                <BaseSelect :outlined="true" null item-value="PK" item-text="TEXT" :label="$t('org')" :lstData="orgList" v-model="selectedORG"> </BaseSelect>
                            </v-col>
                            <v-col cols='12' class="py-1">
                                <BaseInput :outlined="true" :clearable="false" :label="$t('name_id')" v-model="searchText" @keyPressEnter="onSearch"></BaseInput>
                            </v-col>
                        </v-row>
                        <BaseGridView :headertype="1" ref='idGrid' :height="500" :header="header1" @cellClick="selectedEmp"></BaseGridView>
                    </v-card>
                </v-col>
                <v-col cols='12' :lg="search_yn ? 10 : 12" class="px-4 mb-0 pb-0">
                    <v-row class='my-0 py-0'>
                        <v-col cols='12' lg='3' align='center' class='my-0 py-0'>
                            <BasePhoto   BasePhoto v-model="data.PHOTO_PK" ref="photo"></BasePhoto>
                        </v-col>
                        <v-col cols='12' lg='9' class='my-0 py-0'>
                            <v-row class='my-0 py-0'>
                                <v-col cols='12' lg='4' class='mb-0 pb-0'>
                                    <v-row no-gutters>
                                        <v-col cols='12' lg="1">
                                            <v-badge  offset-x='55'  color="green" :content="$t('by_hand')" style="font-size: 0.35rem">
                                                <v-checkbox  v-model="data.ID_BY_HAND"   color="red darken-3" true-value="Y" false-value="N"  hide-details  class='my-0 py-0'></v-checkbox>
                                            </v-badge>
                                        </v-col>
                                        <v-col cols='12' lg="6" class="pr-1">
                                            <BaseInput :outlined="true"  :clearable="false"  :label="$t('emp_id')" v-model="data.EMP_ID" :rules="data.ID_BY_HAND ? ( data.ID_BY_HAND !=='Y' ? [] : validationRule.nameRules  ) : validationRule.nameRules" @keyPressEnter="getEmployeePk"></BaseInput>
                                        </v-col>
                                        <v-col cols='12' lg="5">
                                            <BaseInput :outlined="true"  :clearable="false"  :label="$t('id_num')" v-model="data.ID_NUM" ></BaseInput>
                                        </v-col>
                                    </v-row>
                                
                                </v-col>
                                <v-col cols='12' lg='4' class='mb-0 pb-0'>
                                    <v-row  no-gutters>
                                        <v-col cols='12' lg='6' class='pr-1'>
                                            <BaseDatePicker :outlined="true"   :clearable="false"    :label="$t('join_dt')" v-model="data.JOIN_DT" default :rules="validationRule.nameRules"></BaseDatePicker>
                                        </v-col>
                                        <v-col cols='12' lg='6' class='pl-1'>
                                            <BaseDatePicker :outlined="true" :isClearable="true"      :label="$t('left_dt')" v-model="data.LEFT_DT" null></BaseDatePicker>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols='12' lg='4' class='mb-0 pb-0'>
                                    <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('resign_type')"   :lstData="resignList" v-model="data.RESIGN_TYPE" :rules="data.LEFT_DT ? validationRule.nameRules : []"
                                        prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0004', 'resignList')" 
                                    ></BaseSelect>
                                </v-col>
                            </v-row>
                            <v-row class='my-0 py-0'>
                                <v-col cols='12' lg='4' class='mb-0 pb-0'>
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('full_name')" v-model="data.FULL_NAME" :rules="validationRule.nameRules"></BaseInput>
                                </v-col>
                                <v-col cols='12' lg='4' class='mb-0 pb-0'>
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('full_kname')" v-model="data.FULL_KNAME" ></BaseInput>
                                </v-col>
                                <v-col cols='12' lg='4' class='mb-0 pb-0'>
                                    <v-row  no-gutters>
                                        <v-col cols='12' lg='6' class='pr-1'>
                                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('job_type')"   :lstData="jobList" v-model="data.JOB_TYPE" 
                                                        prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0010', 'jobList')" 
                                            ></BaseSelect>
                                        </v-col>
                                        <v-col cols='12' lg='6' class='pl-1'>
                                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('pos_type')"   :lstData="posList" v-model="data.POS_TYPE" :rules="validationRule.selectRules"
                                                prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0008', 'posList')" 
                                            ></BaseSelect>
                                        </v-col>
                                    </v-row>
                                    
                                </v-col>
                            </v-row>
                            <v-row class='my-0 py-0'>
                                <v-col cols='12' lg='4' class='mb-0 pb-0'>
                                    <BaseSelect :outlined="true" null      item-value="PK" item-text="TEXT" :label="$t('org')" :lstData="orgList" v-model="data.TCO_ORG_PK" :rules="validationRule.selectRules"> </BaseSelect>
                                </v-col>
                                <v-col cols='12' lg='4' class='mb-0 pb-0'>
                                    <BaseSelect :outlined="true" null      item-value="PK" item-text="TEXT" :label="$t('work_group')"   :lstData="wgList" v-model="data.THR_WG_PK" :rules="validationRule.selectRules"></BaseSelect>
                                </v-col>
                                <v-col cols='12' lg='4' class='mb-0 pb-0'>
                                    <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('emp_type')"   :lstData="empTypeList" v-model="data.EMPLOYEE_TYPE" :rules="validationRule.selectRules"> </BaseSelect>
                                </v-col>
                            </v-row>
                            <v-row class='my-0 py-0'>
                                <v-col cols='12' class='my-0 pb-0'>
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('permanent_addr')" v-model="data.PERMANENT_ADDR" ></BaseInput>
                                </v-col>
                            </v-row>
                            <v-row class='my-0 py-0' >
                                <v-col cols='12' class='my-0 pb-0'>
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('present_addr')" v-model="data.PRESENT_ADDR" ></BaseInput>
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>

                    <v-row class='my-0 py-0'>
                        <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('nation')"   :lstData="nationList" v-model="data.NATION" :rules="validationRule.selectRules"
                                prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0009', 'nationList')" 
                            > </BaseSelect>
                        </v-col>
                        <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseInput :outlined="true"  :clearable="false"  :label="$t('tel')" v-model="data.TEL" ></BaseInput>
                        </v-col>
                        <v-col cols='12' lg='6' class='my-0 pb-0'>
                            <BaseInput :outlined="true"  :clearable="false"  :label="$t('email')" v-model="data.EMAIL" ></BaseInput>
                        </v-col>
                    </v-row>

                    <v-row class='my-0 py-0'>
                        <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseDatePicker :outlined="true"      :label="$t('birth_dt')" :selectMode="false" v-model="data.BIRTH_DT"  null :rules="validationRule.nameRules"></BaseDatePicker>
                        </v-col>
                        <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('place_birth')"   :lstData="birthPlaceList" v-model="data.PLACE_BIRTH"
                                prepend-inner-icon="mdi-pencil-circle-outline" @click:prepend-inner="commcodeDialog('HR0021', 'birthPlaceList')" 
                            > </BaseSelect>
                        </v-col>
                        <v-col cols='12' lg='3' class='my-0 pb-0' >
                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('gender')"   :lstData="genderList" v-model="data.SEX"> </BaseSelect>
                        </v-col>
                        <v-col cols='12' lg='3' class='my-0 pb-0'>
                            <BaseSelect :outlined="true" null      item-value="CODE" item-text="NAME" :label="$t('marital_status')"   :lstData="marriedList" v-model="data.MARRIED_YN"> </BaseSelect>
                        </v-col>
                    </v-row>


                    <BaseTabs ref="tabs" @tabchanged="onChangeTab" class="my-2">
                        <BaseTab :name="$t('expand1')">
                            <!--================================================================================== -->
                            <!--==================================PASSPORT INFO=================================== -->
                            <!--================================================================================== -->
                            <v-row no-gutters class="pt-2">
                                <v-col cols="12">
                                    <v-card-title class="subtitle-1 light-blue lighten-4 black--text py-1"  >
                                        <span>{{ $t('passport_info') }}</span>
                                    </v-card-title>
                                </v-col>
                            </v-row>

                            <v-row class='my-0 py-0' align="center" justify="center">
                                <v-col cols='12' lg='3' class='my-0 pb-0'>
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('passport_no')" v-model="data.PASSPORT_NO" ></BaseInput>
                                </v-col>
                                <v-col cols='12' lg='3' class='my-0 pb-0'>
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseDatePicker :outlined="true"      :label="$t('from_dt')" v-model="data.PASSPORT_FROM_DT"  null></BaseDatePicker>
                                        </v-col>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseDatePicker :outlined="true"      :label="$t('to_dt')" v-model="data.PASSPORT_TO_DT"  null></BaseDatePicker>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols='12' lg='5' class='my-0 pb-0' >
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('remark')" v-model="data.PASSPORT_REMARK" ></BaseInput>
                                </v-col>
                                <v-col cols='12' lg='1' class='my-0 pb-0'>
                                    <v-row no-gutters>
                                        <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" @onclick="addNewPassport" v-bind:disabled.sync="isProcessing" />
                                    </v-row>
                                </v-col>
                            </v-row>



                            <!--================================================================================== -->
                            <!--==================================VISA INFO=================================== -->
                            <!--================================================================================== -->
                            <v-row no-gutters class="pt-2">
                                <v-col cols="12">
                                    <v-card-title class="subtitle-1 light-blue lighten-4 black--text py-1"  >
                                        <span>{{ $t('visa_info') }}</span>
                                    </v-card-title>
                                </v-col>
                            </v-row>

                            <v-row class='my-0 py-0' align="center" justify="center">
                                <v-col cols='12' lg='3' class='my-0 pb-0'>
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('visa_no')" v-model="data.VISA_NO" ></BaseInput>
                                </v-col>
                                <v-col cols='12' lg='3' class='my-0 pb-0'>
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseDatePicker :outlined="true"      :label="$t('from_dt')" v-model="data.VISA_FROM_DT"  null></BaseDatePicker>
                                        </v-col>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseDatePicker :outlined="true"      :label="$t('to_dt')" v-model="data.VISA_TO_DT"  null></BaseDatePicker>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols='12' lg='5' class='my-0 pb-0' >
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('remark')" v-model="data.VISA_REMARK" ></BaseInput>
                                </v-col>
                                <v-col cols='12' lg='1' class='my-0 pb-0'>
                                    <v-row no-gutters>
                                        <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" @onclick="addNewVisa" v-bind:disabled.sync="isProcessing" />
                                    </v-row>
                                </v-col>
                            </v-row>

                            <!--================================================================================== -->
                            <!--==================================RESIDENCE INFO=================================== -->
                            <!--================================================================================== -->
                            <v-row no-gutters class="pt-2">
                                <v-col cols="12">
                                    <v-card-title class="subtitle-1 light-blue lighten-4 black--text py-1"  >
                                        <span>{{ $t('residence_info') }}</span>
                                    </v-card-title>
                                </v-col>
                            </v-row>

                            <v-row class='my-0 py-0' align="center" justify="center">
                                <v-col cols='12' lg='3' class='my-0 pb-0'>
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('residence_no')" v-model="data.RESIDENCE_NO" ></BaseInput>
                                </v-col>
                                <v-col cols='12' lg='3' class='my-0 pb-0'>
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseDatePicker :outlined="true"      :label="$t('from_dt')" v-model="data.RESIDENCE_FROM_DT"  null></BaseDatePicker>
                                        </v-col>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseDatePicker :outlined="true"      :label="$t('to_dt')" v-model="data.RESIDENCE_TO_DT"  null></BaseDatePicker>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols='12' lg='5' class='my-0 pb-0' >
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('remark')" v-model="data.RESIDENCE_REMARK" ></BaseInput>
                                </v-col>
                                <v-col cols='12' lg='1' class='my-0 pb-0'>
                                    <v-row no-gutters>
                                        <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" @onclick="addNewResidence" v-bind:disabled.sync="isProcessing" />
                                    </v-row>
                                </v-col>
                            </v-row>


                            <!--================================================================================== -->
                            <!--==================================WORKING_PERMIT INFO=================================== -->
                            <!--================================================================================== -->
                            <v-row no-gutters class="pt-2">
                                <v-col cols="12">
                                    <v-card-title class="subtitle-1 light-blue lighten-4 black--text py-1"  >
                                        <span>{{ $t('working_permit_info') }}</span>
                                    </v-card-title>
                                </v-col>
                            </v-row>

                            <v-row class='my-0 py-0' align="center" justify="center">
                                <v-col cols='12' lg='3' class='my-0 pb-0'>
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('working_permit_no')" v-model="data.WORKING_PERMIT_NO" ></BaseInput>
                                </v-col>
                                <v-col cols='12' lg='3' class='my-0 pb-0'>
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseDatePicker :outlined="true"      :label="$t('from_dt')" v-model="data.WORKING_PERMIT_FROM_DT"  null></BaseDatePicker>
                                        </v-col>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseDatePicker :outlined="true"      :label="$t('to_dt')" v-model="data.WORKING_PERMIT_TO_DT"  null></BaseDatePicker>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols='12' lg='3' class='my-0 pb-0'>
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseInput :outlined="true"  :clearable="false"  :label="$t('classification')" v-model="data.WORKING_PERMIT_CLASSIFICATION" ></BaseInput>
                                        </v-col>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseInput :outlined="true"  :clearable="false"  :label="$t('issue_place')" v-model="data.WORKING_PERMIT_ISSUE_PLACE" ></BaseInput>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols='12' lg='2' class='my-0 pb-0' >
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('remark')" v-model="data.WORKING_PERMIT_REMARK" ></BaseInput>
                                </v-col>
                                <v-col cols='12' lg='1' class='my-0 pb-0'>
                                    <v-row no-gutters>
                                        <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" @onclick="addNewWorkingPermit" v-bind:disabled.sync="isProcessing" />
                                    </v-row>
                                </v-col>
                            </v-row>

                            <!--================================================================================== -->
                            <!--==================================RENT HOUSE INFO=================================== -->
                            <!--================================================================================== -->
                            <v-row no-gutters class="pt-2">
                                <v-col cols="12">
                                    <v-card-title class="subtitle-1 light-blue lighten-4 black--text py-1"  >
                                        <span>{{ $t('rent_house_info') }}</span>
                                    </v-card-title>
                                </v-col>
                            </v-row>

                            <v-row class='my-0 py-0' align="center" justify="center">
                                <v-col cols='12' lg='3' class='my-0 pb-0'>
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseInput :outlined="true" :label="$t('house_holder')" v-model="data.RENT_HOUSE_HOUSEHOLDER" ></BaseInput>
                                        </v-col>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseInput :outlined="true" :label="$t('house_fee')" v-model="data.RENT_HOUSE_FEE"  number="2" > </BaseInput>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols='12' lg='3' class='my-0 pb-0'>
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseInput :outlined="true" :label="$t('deposit')" v-model="data.RENT_HOUSE_DEPOSIT" number="2" ></BaseInput>
                                        </v-col>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseDatePicker :outlined="true"      :label="$t('payment_dt')" v-model="data.RENT_HOUSE_PAYMENT_DT"  null></BaseDatePicker>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols='12' lg='3' class='my-0 pb-0'>
                                    <v-row no-gutters>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseDatePicker :outlined="true"      :label="$t('from_dt')" v-model="data.RENT_HOUSE_FROM_DT"  null></BaseDatePicker>
                                        </v-col>
                                        <v-col cols="12" lg="6" class="px-1">
                                            <BaseDatePicker :outlined="true"      :label="$t('to_dt')" v-model="data.RENT_HOUSE_TO_DT"  null></BaseDatePicker>
                                        </v-col>
                                    </v-row>
                                </v-col>
                                <v-col cols='12' lg='2' class='my-0 pb-0' >
                                    <BaseInput :outlined="true"  :clearable="false"  :label="$t('remark')" v-model="data.RENT_HOUSE_REMARK" ></BaseInput>
                                </v-col>
                                <v-col cols='12' lg='1' class='my-0 pb-0'>
                                    <v-row no-gutters>
                                        <BaseButton btn_type="icon" icon_type="add" :btn_text="$t('add')" @onclick="addNewRentHouse" v-bind:disabled.sync="isProcessing" />
                                    </v-row>
                                </v-col>
                            </v-row>

                        </BaseTab>
                        <BaseTab :name="$t('expand2')" :eager="false">
                            <v-row no-gutters>
                                <v-spacer></v-spacer>
                                <BaseButton btn_type="default" icon_type="add" :btn_text="$t('add')" @onclick="onAddNewFAM"  v-bind:disabled.sync="isProcessing" />
                                <BaseButton btn_type="default" icon_type="delete" :btn_text="$t('delete')" @onclick="onDeleteFAM(true)"  v-bind:disabled.sync="isProcessing" />
                                <BaseButton btn_type="default" icon_type="undelete" :btn_text="$t('undelete')" @onclick="onDeleteFAM(false)"  v-bind:disabled.sync="isProcessing"  />
                            </v-row>

                            <BaseGridView :headertype="1" ref='idGridFAM'  
                                :height="280" :header="headerFAM" :editable="true"
                            ></BaseGridView>
                        </BaseTab>
                    </BaseTabs>
                </v-col>
            </v-row>
        </v-form>
        <CommCodeModify ref="commcodemodify" :tco_company_pk="dataOrgCompany" :parent_code="parentCodeModify" @callback="commcodeCallback"></CommCodeModify>
    </v-container>
</template>


<script>
import HRBasicFilter from '@/components/part/10/controls/hr_basic_filter.vue';
import CommCodeModify from '@/components/dialog/CommonCodeModifyDialog';
import moment from 'moment'

export default {
    layout: 'default',
    middleware: 'user',

    components: {
        'hr-basic-filter': HRBasicFilter,
        CommCodeModify
    },

    data: () => ({
        search_yn:false,
        formIsValid: undefined,
        selectedCompany:null,
        selectedORG:null,
        searchText:'',
        parentCodeModify:null,
        objListModify: null,


        header1:[],
        headerFAM:[],

        orgList:[],
        wgList:[],
        empTypeList:[],
        posList:[],
        jobList:[],
        birthPlaceList:[],
        genderList:[],
        marriedList:[],
        placeIDList:[],
        nationList:[],
        eduList:[],
        ethnicList:[],
        religList:[],
        nativeCountryList:[],
        probList:[],
        contractList:[],
        salPeriodList:[],
        salTypeList:[],
        payTypeList:[],
        moneyKindList:[],
        bankTypeList:[],
        bankBranchList:[],
        costgroupList:[],
        costkindList:[],
        resignList:[],
        degreeList:[],
        relationList:[],


        pk:0,
        data:null,
        params: null,
        dataOrgCompany:null,


        params : [
            "_rowstatus", "PK", "EMP_ID", "ID_NUM", "JOIN_DT", "LEFT_DT", "FULL_NAME", "FULL_KNAME", "JOB_TYPE", "POS_TYPE", "TCO_ORG_PK", "THR_WG_PK", "EMPLOYEE_TYPE",
            "PERMANENT_ADDR", "PRESENT_ADDR", "NATION", "TEL", "EMAIL", "BIRTH_DT", "PLACE_BIRTH", "SEX", "MARRIED_YN", "PERSON_ID",
            "ISSUE_DT", "PLACE_PER_ID", "NATIVE_COUNTRY", "EDU_TYPE", "ETHNIC_TYPE", "RELIG_TYPE", "PROB_TYPE", "BEGIN_PROBATION", "END_PROBATION",
            "CONTRACT_TYPE", "CONTRACT_NO", "SALARY_YN", "NET_SALARY_YN", "OT_YN", "UNION_YN", "SOCIAL_YN", "HEALTH_YN", "UNEMP_YN", "SAL_PERIOD",
            "ALE_DAY_IN_YEAR", "PIT_TAX_NO", "SALARY_TYPE", "PAY_TYPE", "MONEY_KIND", "BANK_TYPE", "BANK_BRANCH", "ACCOUNT",
            "COST_GROUP", "COST_KIND", "TAC_ABPL_PK", "PHOTO_PK", "ID_BY_HAND", "ACCIDENT_INS_YN",  "RESIGN_TYPE"
            , "PASSPORT_PK", "PASSPORT_NO", "PASSPORT_FROM_DT", "PASSPORT_TO_DT", "PASSPORT_REMARK"
            , "VISA_PK", "VISA_NO ", "VISA_FROM_DT", "VISA_TO_DT", "VISA_REMARK"
            , "RESIDENCE_PK", "RESIDENCE_NO", "RESIDENCE_FROM_DT", "RESIDENCE_TO_DT", "RESIDENCE_REMARK"
            , "WORKING_PERMIT_PK", "WORKING_PERMIT_NO", "WORKING_PERMIT_FROM_DT", "WORKING_PERMIT_TO_DT", "WORKING_PERMIT_CLASSIFICATION", "WORKING_PERMIT_ISSUE_PLACE","WORKING_PERMIT_REMARK"
            , "RENT_HOUSE_PK", "RENT_HOUSE_FEE", "RENT_HOUSE_DEPOSIT", "RENT_HOUSE_FROM_DT", "RENT_HOUSE_TO_DT", "RENT_HOUSE_HOUSEHOLDER", "RENT_HOUSE_PAYMENT_DT", "RENT_HOUSE_REMARK"
        ],

        dsoSearch:{
            type: 'grid',
            selpro: 'hr_sel_1011150_search_grid',
        },

        dsoEmpPk: {
            type: 'control',
            selpro: 'hr_sel_1011150_emp_pk',
        },

        dsoMain: {
            type: 'control',
            selpro: 'hr_sel_1011150_main_emp',
            updpro: 'hr_upd_1011150_main_emp',
        },

        dsoFamily:{
            type: 'grid',
            selpro: 'hr_sel_1011150_family',
            updpro: 'hr_upd_1011150_family',
            elname: [
                "_rowstatus", "PK", "THR_EMP_PK", "FULL_NAME", "RELATION", "SEX", "BIRTH_DT", "BIRTH_PLACE", "ADDRESS", "NATION", "TELEPHONE", "DEPEND_FLAG", "START_DT", "END_DT"
                , "NEW_PASSPORT", "PASSPORT_PK", "PASSPORT_NO", "PASSPORT_FROM_DT", "PASSPORT_TO_DT", "NEW_VISA", "VISA_PK", "VISA_NO", "VISA_FROM_DT", "VISA_TO_DT"
            ],
            requirecol:[ "FULL_NAME", "RELATION"]
        },
    }),

    computed: {
        user: function () {
            return this.$store.getters["auth/user"];
        },
        limitHeight() {
            return this.windowHeight - 350
        },
    },

    created() {
        this.selectedCompany = this.user.TCO_COMPANY_PK;
        this.dataOrgCompany = this.user.TCO_COMPANY_PK;
        this.initOject();
        this.createHeader();
    },

    watch:{
        'data.LEFT_DT': function(value){
            if(!value ){
                this.data.RESIGN_TYPE = "";
            }
        },
        'data.TCO_ORG_PK': function(value){
            let org = this.orgList.find(q => q["PK"] == value);
            if (org) {
                let company_pk = org['TCO_COMPANY_PK'];
                if (this.dataOrgCompany != company_pk) {
                    this.dataOrgCompany = company_pk;
                }
            }
        },
        dataOrgCompany: async (value) =>{
            if(!!value && this) {
                await this.prepareCommonData();
                try{  this.data["THR_WG_PK"] = null; } catch {}
            }
        },
        selectedORG: function(value){
            if(value){
                this.onSearch();
            }
        }
    },

    methods: {
        initOject() {
            this.data = this._initObject(this.params);
        },

        async prepareCommonData(){
            this.orgList = await this._getOrgByUser(this.user.PK);
            this.wgList =  await this._getWorkGroup(this.dataOrgCompany);

            let parentCodes = [
                "HR0017", "HR0008", "HR0010", "HR0021", "HR0007", "HR0252", "HR0014" , "HR0009", "HR0011", "HR0015", "HR0016", "HR0021", "HR0002", "HR0001"
                , "HR0030", "HR0056", "HR0023", "HR0040", "HR0020", "HR0116", "HR0092" , "HR0093", "HR0019", "HR0006", "HR0004", 'HR0160', "HR0024"
            ] ;
            let listCommonCode = await this._getCommonCode2( parentCodes,  this.dataOrgCompany  );

            let maritals = [
                { CODE: "N", NAME: this.$t("single")},
                { CODE: "Y", NAME: this.$t("married")},
                { CODE: "D", NAME: this.$t("divorced")},
            ];

            this.empTypeList = listCommonCode[0];
            this.posList = listCommonCode[1];
            this.jobList = listCommonCode[2];
            this.birthPlaceList = listCommonCode[3];
            this.genderList = listCommonCode[4];
            this.marriedList = maritals;
            this.placeIDList = listCommonCode[6];
            this.nationList = listCommonCode[7];
            this.eduList = listCommonCode[8];
            this.ethnicList = listCommonCode[9];
            this.religList = listCommonCode[10];
            this.nativeCountryList = listCommonCode[11];
            this.probList = listCommonCode[12];
            this.contractList = listCommonCode[13];
            this.salPeriodList = listCommonCode[14];
            this.salTypeList = listCommonCode[15];
            this.payTypeList = listCommonCode[16];
            this.moneyKindList = listCommonCode[17];
            this.bankTypeList = listCommonCode[18];
            this.bankBranchList = listCommonCode[19];
            this.costgroupList = listCommonCode[20];
            this.costkindList = listCommonCode[21];
            this.allowanceList = listCommonCode[22];
            this.salaryStandardFix = listCommonCode[23];
            this.resignList = listCommonCode[24];
            this.degreeList = listCommonCode[25];
            this.relationList = listCommonCode[26];
            this.resignList.push({CODE: "", NAME: " "});

            this.headerFAM = [
                { title: ("full_name"),  field: "FULL_NAME", editable: true,  type: "", width: 250},
                { title: ("relation"),  field: "RELATION",  type: "list", editable: true, width: 150, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.relationList}},
                { title: ("gender"),  field: "SEX",  type: "list", editable: true, width: 150, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.genderList}},
                { title: ("birth_dt"),  field: "BIRTH_DT",  type: "date" , editable: true},
                { title: ("birth_place"),  field: "BIRTH_PLACE",  type: "", editable: true},
                { title: ("address"),  field: "ADDRESS",  type: "", editable: true},
                { title: ("nation"),  field: "NATION",  type: "list", editable: true, width: 150, datasource: { KEY: 'CODE', VALUE:'NAME', data: this.nationList}},
                { title: ("telephone"),  field: "TELEPHONE",  type: "", editable: true},
                { title: ("depend_flag"),  field: "DEPEND_FLAG",  type: "boolean", editable: true},
                { title: ("start_dt"),  field: "START_DT",  type: "date" , editable: true},
                { title: ("end_dt"),  field: "END_DT",  type: "date" , editable: true},

                { title: ("new_passport"),  field: "NEW_PASSPORT",  type: "boolean", editable: true},
                { title: ("passport_no"),  field: "PASSPORT_NO",  type: "", editable: true},
                { title: ("passport_from_dt"),  field: "PASSPORT_FROM_DT",  type: "date" , editable: true},
                { title: ("passport_to_dt"),  field: "PASSPORT_TO_DT",  type: "date" , editable: true},

                { title: ("new_visa"),  field: "NEW_VISA",  type: "boolean", editable: true},
                { title: ("visa_no"),  field: "VISA_NO",  type: "", editable: true},
                { title: ("visa_from_dt"),  field: "VISA_FROM_DT",  type: "date" , editable: true},
                { title: ("visa_to_dt"),  field: "VISA_TO_DT",  type: "date" , editable: true},
            ];
        },

        setDefaultData(){
            this.data.PK = null;
            this.data.ID_BY_HAND = 'N';
            // this.data.SALARY_YN = 'Y';
            // this.data.OT_YN = 'Y';
            // this.data.MONEY_KIND = "01";
            this.data.ALE_DAY_IN_YEAR = 12;
            this.data.RESIGN_TYPE = null;

            this.data.JOIN_DT = moment(new Date()).format('YYYYMMDD');

            // SET DEFAULT VALUE : NATION = VIET NAM
            let DEF_NATION = this.nationList.find(element => element["DEF_YN"] == 'Y');
            if (DEF_NATION != null && DEF_NATION != undefined) {
                this.data.NATION = DEF_NATION["CODE"];
            }

            // SET DEFAULT VALUE : BANK TYPE = VIETCOM BANK
            let BANKTYPE = this.bankTypeList.find(element => element["DEF_YN"] == 'Y');
            if (BANKTYPE != null && BANKTYPE != undefined) {
                this.data.BANK_TYPE = BANKTYPE["CODE"];
            }

            // SET DEFAULT VALUE : PAY TYPE = BANK
            let PAYTYPE = this.payTypeList.find(element => element["DEF_YN"] == 'Y');
            if (PAYTYPE != null && PAYTYPE != undefined) {
                this.data.PAY_TYPE = PAYTYPE["CODE"];
            }
        },

        async createHeader(){
            await this.prepareCommonData();
            this.setDefaultData();
            this.header1 = [
                { title: ("emp_id"),  field: "EMP_ID",  type: ""},
                { title: ("full_name"),  field: "FULL_NAME",  type: "", width: 250},
            ];
        },

        onReset(){
            this.initOject();
            this.setDefaultData();

            try { this.idGridFAM.Clear() } catch{}
        },

        commcodeDialog(parent, objList){
            this.parentCodeModify =  parent;
            this.objListModify = objList;
            this.$refs.commcodemodify.dialogIsShow = true;
        },

        async commcodeCallback(data, flagModify){
            if(flagModify) {
                this[this.objListModify] =  await this._getCommonCode(this.parentCodeModify, this.dataOrgCompany);
            }
        },

        async onSearch() {
            this.dsoSearch.para =  [this.selectedORG, this.searchText];
            this.$refs.idGrid.onSearch(this.dsoSearch);
        },

        async selectedEmp(data){
            if(data){
                if(data.data) {
                    this.data.PK = data.data.PK;
                    await this.getEmployee();
                }
            }   
        },

        async getEmployeePk(){
            this.dsoEmpPk.para = [this.data.EMP_ID];

            const result = await this._dsoCall(this.dsoEmpPk, 'select', false)
            if (result) {
                this.data.PK = result.PK;
                if (this.data.PK > 0) {
                    await this.getEmployee();
                } else {
                    this.showNotification("danger", this.$t("dont_have_emp_id"), '');
                }
            } else {
                this.showNotification("danger", this.$t("dont_have_emp_id"), '');
            }

        },

        async getEmployee(){
            this.dsoMain.para = [this.data.PK];
            const result = await this._dsoCall(this.dsoMain, 'select', false);

            if(result) {
                this.data = {...result};
                try {
                    await this.onSearchFAM();
                } catch {}
            } 
        },

        async onChangeTab(activeTab) {
			try {
                await this.wait(500);
				if(activeTab == 1 && this.$refs.idGridFAM != undefined && this.$refs.idGridFAM.getData().length <= 0) {
					await this.onSearchFAM();
				}
			} catch {}
		},

        async onSave(){
            let validFamily =  this.$refs.idGridFAM ? this.$refs.idGridFAM.onCheckValid(this.dsoFamily.requirecol) : true;
            if(   this.$refs.entryForm.validate() && validFamily   ) {
                let savedPhoto = await this.$refs.photo.Save();
                this.formIsValid = true;

                if(this.data._rowstatus !=='i' && this.data._rowstatus !=='d'){
                    this.data._rowstatus = 'u';
                }

                let _status = this.data._rowstatus+"";

                this.dsoMain.para = [this.data.PK];
                this.dsoMain.elname= this.params;
                this.dsoMain.data = this.data;

                const result = await this._dsoCall(this.dsoMain, 'update', true)
                if(result) {
                    this.data = result;
                    try {
                        await this.onSaveFAM();
                    }
                    catch {}

                    if(this.search_yn){
                        this.onSearch();
                    }
                } else {
                    this.showNotification("danger", this.$t("error_occurs"), '');
                }
            } else{
                this.formIsValid = false;
                this.showNotification("danger", this.$t("please_input_data"), '');
            }
        },

        addNewPassport(){
            this.data.PASSPORT_PK        = null;
            this.data.PASSPORT_NO        = null;
            this.data.PASSPORT_FROM_DT   = null;
            this.data.PASSPORT_TO_DT     = null;
            this.data.PASSPORT_REMARK    = null;
        },

        addNewVisa(){
            this.data.VISA_PK                           = null;
            this.data.VISA_NO                           = null;
            this.data.VISA_FROM_DT                      = null;
            this.data.VISA_TO_DT                        = null;
            this.data.VISA_REMARK                       = null;
        },

        addNewResidence(){
            this.data.RESIDENCE_PK                      = null;
            this.data.RESIDENCE_NO                      = null;
            this.data.RESIDENCE_FROM_DT                 = null;
            this.data.RESIDENCE_TO_DT                   = null;
            this.data.RESIDENCE_REMARK                  = null;
        },

        addNewWorkingPermit(){
            this.data.WORKING_PERMIT_PK                 = null;
            this.data.WORKING_PERMIT_NO                 = null;
            this.data.WORKING_PERMIT_FROM_DT            = null;
            this.data.WORKING_PERMIT_TO_DT              = null;
            this.data.WORKING_PERMIT_CLASSIFICATION     = null;
            this.data.WORKING_PERMIT_ISSUE_PLACE        = null;
            this.data.WORKING_PERMIT_REMARK             = null;
        },

        addNewRentHouse(){
            this.data.RENT_HOUSE_PK                     = null;
            this.data.RENT_HOUSE_FEE                    = null;
            this.data.RENT_HOUSE_DEPOSIT                = null;
            this.data.RENT_HOUSE_FROM_DT                = null;
            this.data.RENT_HOUSE_TO_DT                  = null;
            this.data.RENT_HOUSE_HOUSEHOLDER            = null;
            this.data.RENT_HOUSE_PAYMENT_DT             = null;
            this.data.RENT_HOUSE_REMARK                 = null;
        },

        async onSearchFAM(){
            this.dsoFamily.para = [this.data.PK];
            this.$refs.idGridFAM.onSearch(this.dsoFamily, false);
        },

        onAddNewFAM(){
            let newData = { PK: new Date(), _rowstatus: 'i' };
            this.$refs.idGridFAM.onAdd(newData);
        },

        async onSaveFAM(){
            this.$refs.idGridFAM.onSetAll("THR_EMP_PK", this.data.PK, false);
            this.dsoFamily.para = [this.data.PK];
            return await this.$refs.idGridFAM.onSave(this.dsoFamily, false);
        },

        onDeleteFAM(isDelete){
            this.$refs.idGridFAM.onSetMarkedDelete(isDelete);
        },
    },


}
</script>