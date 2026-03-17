<template>
    <v-container fluid class="px-0 pt-0">

        <!--<v-row no-gutters>
        <v-col cols="12">
            <v-btn-toggle dense
                          mandatory
                          :color="currentTheme"
                          v-model="selectedTab">
                <v-btn value="tab1">{{ $t('register') }}</v-btn>
            </v-btn-toggle>
        </v-col>
    </v-row>-->

        <v-row no-gutters align="center" justify="center" class="pt-0 font-weight-bold">
            <v-col cols='12' align="left">
                <v-row no-gutters>
                    <v-col cols='7' align="left">
                        <v-card outlined tile v-resize="onResize" style="height: 100% !important; width: 100% !important">
                            <v-card>
                                <v-row no-gutters>
                                    <v-col cols="12" lg="12" align="left">
                                        <v-row no-gutters>
                                            <v-col cols="12" lg="12">
                                                <v-row no-gutters>
                                                    <v-col cols="12" lg="3" class='pl-1 pr-1 pt-2'>
                                                        <BaseSelect :outlined="true"
                                                                    item-value="PK"
                                                                    item-text="TEXT"
                                                                    :label="$t('company')"
                                                                    :lstData="companyList"
                                                                    v-model="selectedCompany">
                                                        </BaseSelect>
                                                    </v-col>
                                                    <v-col cols="12" lg="6" class='pl-1 pr-1 pt-2'>
                                                        <BaseSelect :outlined="true"
                                                                    item-value="PK"
                                                                    item-text="TEXT"
                                                                    :label="$t('org_nm')"
                                                                    :lstData="orgList"
                                                                    v-model="selectedOrg">
                                                        </BaseSelect>
                                                    </v-col>
                                                    <v-col cols="12" lg="3" class='pl-1 pr-1 pt-2'>
                                                        <BaseSelect :outlined="true"
                                                                    item-value="CODE"
                                                                    item-text="NAME"
                                                                    :label="$t('status')"
                                                                    :lstData="StatusList"
                                                                    v-model="selectedStatus">
                                                        </BaseSelect>
                                                    </v-col>
                                                </v-row>
                                            </v-col>
                                        </v-row>

                                        <v-row no-gutters>
                                            <v-col cols="12" lg="12" align="left">
                                                <v-row no-gutters align="center">
                                                    <v-col cols="12" lg="3" class='pl-1 pr-1 pt-2'>
                                                        <BaseSelect :outlined="true"
                                                                    item-value="CODE"
                                                                    item-text="NAME"
                                                                    :label="$t('photo_yn')"
                                                                    :lstData="PhotoList"
                                                                    v-model="selectedPhoto">
                                                        </BaseSelect>
                                                    </v-col>
                                                    <!--<v-col cols="12" lg="3" class='pl-1 pr-1 pt-2'>
                                                        <BaseSelect :outlined="true"
                                                                    item-value="CODE"
                                                                    item-text="NAME"
                                                                    :label="$t('branch')"
                                                                    :lstData="BranchList"
                                                                    v-model="selectedBranch">
                                                        </BaseSelect>
                                                    </v-col>-->
                                                    <v-col cols="12" lg="6" class='pl-1 pr-1 pt-2'>
                                                        <BaseSelect :outlined="true"
                                                                    item-value="PK"
                                                                    item-text="TEXT"
                                                                    :label="$t('access_time')"
                                                                    :lstData="AccessList"
                                                                    v-model="selectedAccess">
                                                        </BaseSelect>
                                                    </v-col>
                                                    <v-col cols="12" lg="2" class='pl-1 pr-1 pt-2'>
                                                        <BaseSelect :outlined="true"
                                                                    item-value="CODE"
                                                                    item-text="NAME"
                                                                    :label="$t('finger')"
                                                                    :lstData="FingerList"
                                                                    v-model="selectedFinger">
                                                        </BaseSelect>
                                                    </v-col>
                                                    <v-col cols="12" lg="1" class='pl-1 pr-1 pt-2'>
                                                        <v-tooltip top>
                                                            <template v-slot:activator="{ on, attrs }">
                                                                <div v-bind="attrs" v-on="on">
                                                                    <v-btn color="green" small inset hide-details class="white--text py-1" @click="onProcessConfirm('GET_FINGER')">
                                                                        <v-icon>mdi-gesture-swipe-down</v-icon>
                                                                    </v-btn>
                                                                </div>
                                                            </template>
                                                            <span>{{$t('get_finger')}}</span>
                                                        </v-tooltip>

                                                    </v-col>


                                                </v-row>
                                            </v-col>
                                        </v-row>

                                        <v-row no-gutters>
                                            <v-col cols="12" lg="12" align="left">
                                                <v-row no-gutters align="center">
                                                    <v-col cols="12" lg="3" class='pl-1 pr-1 pt-2 '>
                                                        <BaseSelect :outlined="true"
                                                                    item-value="CODE"
                                                                    item-text="NAME"
                                                                    :label="$t('template_yn')"
                                                                    :lstData="TemplateList"
                                                                    v-model="selectedTemplate">
                                                        </BaseSelect>
                                                    </v-col>
                                                    <v-col cols="12" lg="6" class='pl-1 pr-1 pt-2 '>
                                                        <v-text-field dense hide-details outlined class="light-blue lighten-4"
                                                                      :label="$t('emp_id')" v-model="selectedEmp" 
                                                                      @keypress.enter="onSearch">
                                                        </v-text-field>
                                                    </v-col>
                                                    <v-col cols="12" lg="1" class='pl-1 pr-1 pt-2 ' align="center">
                                                        <v-tooltip top>
                                                            <template v-slot:activator="{ on, attrs }">
                                                                <div v-bind="attrs" v-on="on">
                                                                    <v-btn color="orange" small inset hide-details class="white--text py-1" @click="onShowCommand()">
                                                                        <v-icon>mdi-nfc-search-variant</v-icon>
                                                                    </v-btn>
                                                                </div>
                                                            </template>
                                                            <span>{{$t('command')}}</span>
                                                        </v-tooltip>
                                                    </v-col>
                                                    <v-col cols="12" lg="1" class='pl-1 pr-1 pt-2 ' align="center">
                                                        <v-tooltip top>
                                                            <template v-slot:activator="{ on, attrs }">
                                                                <div v-bind="attrs" v-on="on">
                                                                    <v-btn color="red" small inset hide-details class="white--text py-1" @click="onShowSetting()">
                                                                        <v-icon>mdi-account-cog-outline</v-icon>
                                                                    </v-btn>
                                                                </div>
                                                            </template>
                                                            <span>{{$t('setting')}}</span>
                                                        </v-tooltip>
                                                    </v-col>

                                                    <v-col cols="12" lg="1" class='pl-2 pr-4 pt-2' align="right">
                                                        <v-tooltip top>
                                                            <template v-slot:activator="{ on, attrs }">
                                                                <div v-bind="attrs" v-on="on">
                                                                    <v-btn color="blue" small inset hide-details class="subtitle-1 white--text py-1" @click="onSearch()">
                                                                        <v-icon>mdi-magnify </v-icon>
                                                                    </v-btn>
                                                                </div>
                                                            </template>
                                                            <span>{{$t('search')}}</span>
                                                        </v-tooltip>
                                                    </v-col>


                                                </v-row>
                                            </v-col>
                                        </v-row>

                                    </v-col>
                                </v-row>
                                <v-row no-gutters>
                                    <v-col cols="12" lg="12" class=" pt-2">
                                        <!--<hr-grid ref='idGrid'
                                             :height="limitHeight"
                                             :header="headerREGISTER"
                                             :editable="true"
                                             @rownum="setRowNum"
                                             @onCellDblClick="onShowInfo"
                                             @onRowPrepared="changeBackground"
                                             :multiselect="true">

                                    </hr-grid>-->
                                        <BaseGridView ref='idGrid' :headertype="1"
                                                      :editable="true" :multiselect='true'
                                                      :height="limitHeight"
                                                      :header="headerREGISTER"
                                                      @cellClick="onShowInfo"
                                                      :selectionmode="'checkbox'" :autocheckbox='false'
                                                      @rownum="setRowNum">
                                        </BaseGridView>
                                    </v-col>
                                </v-row>
                            </v-card>
                        </v-card>

                    </v-col>

                    <v-col cols="5" align="left">
                        <v-card outlined tile v-resize="onResize" class='pr-1' style="height: 100% !important; width: 100% !important">
                            <v-card>

                                <v-col cols="12" align="center">

                                    <v-row no-gutters>

                                        <v-col cols="4" align="left">
                                            <v-col cols='12' align='center'>
                                                <hr-photo :photopk="data.PHOTO_PK" @returnpk="data.PHOTO_PK = $event"></hr-photo>
                                                <!--<BasePhoto v-model="data.PHOTO_PK" ref="data.PHOTO_PK"></BasePhoto>-->
                                            </v-col>
                                        </v-col>

                                        <v-col cols="8" align="right">
                                            <v-row no-gutters>
                                                <v-col cols='6' class='pl-1 pr-1 pt-2'>
                                                    <v-text-field dense hide-details outlined readonly :label="$t('emp_id')" v-model="data.EMP_ID"></v-text-field>
                                                </v-col>
                                                <v-col cols='6' class='pl-1 pr-1 pt-2'>
                                                    <v-text-field dense hide-details outlined readonly :label="$t('id_num')" v-model="data.ID_NUM"></v-text-field>
                                                </v-col>
                                            </v-row>
                                            <v-row no-gutters>
                                                <v-col cols='12' class='pl-1 pr-1 pt-2'>
                                                    <v-text-field dense hide-details outlined readonly :label="$t('full_name')" v-model="data.FULL_NAME"></v-text-field>
                                                </v-col>
                                            </v-row>
                                            <v-row no-gutters>
                                                <v-col cols='6' class='pl-1 pr-1 pt-2'>
                                                    <BaseSelect :outlined="true"
                                                                item-value="PK"
                                                                item-text="TEXT"
                                                                :label="$t('access_time')"
                                                                :lstData="AccessTimeList"
                                                                v-model="data.ACCESS_TIME_GROUP_CODE">
                                                    </BaseSelect>

                                                </v-col>
                                                <v-col cols='6' class='pl-1 pr-1 pt-2'>
                                                    <BaseSelect :outlined="true"
                                                                item-value="CODE"
                                                                item-text="NAME"
                                                                :label="$t('admin_yn')"
                                                                :lstData="AdminList"
                                                                v-model="data.ADMIN_YN">
                                                    </BaseSelect>
                                                </v-col>
                                            </v-row>
                                            <v-row no-gutters>
                                                <v-col cols='6' class='pl-1 pr-1 pt-2'>
                                                    <v-text-field clearable dense hide-details outlined :label="$t('card_id')" v-model="data.CARD_ID"></v-text-field>
                                                </v-col>
                                                <v-col cols='6' class='pl-1 pr-1 pt-2'>
                                                    <BaseSelect :outlined="true"
                                                                item-value="CODE"
                                                                item-text="NAME"
                                                                :label="$t('option')"
                                                                :lstData="OptionList"
                                                                v-model="data.OPTION_USE">
                                                    </BaseSelect>
                                                </v-col>
                                            </v-row>
                                            <v-row no-gutters>
                                                <v-col cols='6' class='pl-1 pr-1 pt-2'>
                                                    <v-text-field dense hide-details outlined readonly :label="$t('finger_info')" v-model="data.FINGER_INFO"></v-text-field>
                                                </v-col>
                                                <v-col cols='6' class='pl-1 pr-1 pt-2'>
                                                    <v-text-field dense hide-details outlined readonly :label="$t('finger_count')" v-model="data.FINGER_COUNT"></v-text-field>
                                                </v-col>
                                            </v-row>
                                        </v-col>

                                    </v-row>

                                    <v-row no-gutters>

                                        <v-col cols="2">
                                            <v-tooltip top>
                                                <template v-slot:activator="{ on, attrs }">
                                                    <div v-bind="attrs" v-on="on">
                                                        <v-switch v-model="showAccess" inset hide-details></v-switch>
                                                    </div>
                                                </template>
                                                <span>{{$t('show_access_group')}}</span>
                                            </v-tooltip>
                                        </v-col>
                                        <v-col cols="4">

                                        </v-col>
                                        <v-col cols="2" class='pl-1 pr-1 pt-2' align="right">
                                            <v-tooltip top>
                                                <template v-slot:activator="{ on, attrs }">
                                                    <div v-bind="attrs" v-on="on">
                                                        <v-btn color="green" small inset hide-details class="white--text py-1" @click="onProcessConfirm('ENROLL_FINGER')">
                                                            <v-icon>mdi-usb-flash-drive-outline</v-icon>
                                                        </v-btn>
                                                    </div>
                                                </template>
                                                <span>{{$t('enroll')}}</span>
                                            </v-tooltip>
                                        </v-col>
                                        <v-col cols="2" class='pl-1 pr-1 pt-2' align="right">
                                            <v-tooltip top>
                                                <template v-slot:activator="{ on, attrs }">
                                                    <div v-bind="attrs" v-on="on">
                                                        <v-btn color="red" small inset hide-details class="white--text py-1" @click="onProcessConfirm('DELETE_DATA')">
                                                            <v-icon>mdi-upload-off-outline</v-icon>
                                                        </v-btn>
                                                    </div>
                                                </template>
                                                <span>{{$t('delete data')}}</span>
                                            </v-tooltip>
                                        </v-col>
                                        <v-col cols="2" class='pl-1 pr-1 pt-2' align="right">
                                            <v-tooltip top>
                                                <template v-slot:activator="{ on, attrs }">
                                                    <div v-bind="attrs" v-on="on">
                                                        <v-btn color="blue" small inset hide-details class="white--text py-1" @click="onProcessConfirm('UPDATE_DATA')">
                                                            <v-icon>mdi-upload-outline</v-icon>
                                                        </v-btn>
                                                    </div>
                                                </template>
                                                <span>{{$t('update data')}}</span>
                                            </v-tooltip>
                                        </v-col>
                                    </v-row>

                                    <v-row no-gutters class='my-0 py-0 ' v-show="showAccess==false||showAccess==undefined">
                                        <v-col class='pl-1 pr-1' cols="12" align="center">
                                            <!--<v-col cols='12' align='center'>-->
                                            <v-row no-gutters align='center'>
                                                <template>
                                                    <canvas id="canvas"
                                                            width="480"
                                                            height="300"
                                                            ref="canRef"></canvas>
                                                </template>
                                            </v-row>

                                            <!--</v-col>-->
                                        </v-col>
                                    </v-row>

                                    <v-row v-show="showAccess!=false">
                                        <v-col cols="12" align="center">
                                            <v-col cols='12' align='center'>
                                                <v-row align='center'>
                                                    <hr-grid ref='idGrid2'
                                                             :height="limitHeight-220"
                                                             :header="headerACCESS"
                                                             :editable="true"
                                                             @rownum="setRowNum"
                                                             :multiselect="false">

                                                    </hr-grid>
                                                </v-row>

                                            </v-col>
                                        </v-col>
                                    </v-row>

                                </v-col>

                            </v-card>
                        </v-card>
                    </v-col>

                </v-row>

            </v-col>

        </v-row>
        <action-confirm v-if="actionDialog" @onCloseDialog="actionDialog = false" @onConfirm="onProcess" :action='actionProcess'></action-confirm>
        <terminal-dialog ref="Terminal" :params="params_dialog"></terminal-dialog>
        <terminal-cmd-dialog ref="TerminalCmd" ></terminal-cmd-dialog>
        <terminal-enroll-dialog ref="TerminalEnroll" :data="data" @callback="onCallBack"></terminal-enroll-dialog>
    </v-container>
</template>

<script>
    import HRPhoto from '@/components/part/10/controls/hr_photo.vue';
    import HRBasicGrid from '@/components/part/10/controls/hr_grid.vue';
    import commonDialog from '@/components/dialog/CommonCodeDialog';
    import DatePicker from '@/components/control/DatePicker';
    import ActionConfirm from '@/components/dialog/ActionConfirmDialog';
    import moment from "moment";
    import Swal from 'sweetalert2/dist/sweetalert2.js'
    import 'sweetalert2/src/sweetalert2.scss'
    import myImage from '@/assets/images/terminal/finger_picture_10.gif';
    import myImage_on from '@/assets/images/terminal/finger_picture_03.gif';
    import myImage_off from '@/assets/images/terminal/finger_picture_05.gif';
    import Terminal from '@/components/dialog/TerminalDialog.vue';
    import BasePhoto from '@/components/control/BasePhoto.vue';
    import TerminalCmd from '@/components/dialog/TerminalCommandDialog.vue';
    import TerminalEnroll from '@/components/dialog/TerminalEnrollBiomini.vue';


    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'hr-photo': HRPhoto,
            'hr-grid': HRBasicGrid,
            'common-code-dialog': commonDialog,
            'date-picker': DatePicker,
            'action-confirm': ActionConfirm,
            'terminal-dialog': Terminal,
            'base-photo': BasePhoto,
            'terminal-cmd-dialog': TerminalCmd,
            'terminal-enroll-dialog': TerminalEnroll,
        },

        data: () => ({
            Image_All: require('@/assets/images/terminal/finger_picture_10.gif'),
            selectedTab: 'tab1',
            commonCodeDialog: false,

            actionProcess: '',
            actionDialog: false,

            showAccess: false,
            data: {},
            datas: '',
            col: '',

            //TAB1----------------
            rowNum: 0,
            selectedCompany: '',

            companyList: [],
            selectedCompany: '',

            StatusList: [],
            selectedStatus: '',

            FingerList: [],
            selectedFinger: 'ALL',

            OptionList: [],
            AccessTimeList: [],
            AdminList: [],

            BranchList: [],
            selectedBranch: '',

            AccessList: [],
            selectedAccess: '',

            orgList: [],
            selectedOrg: '',

            TemplateList: [],
            selectedTemplate: '',

            PhotoList: [],
            selectedPhoto: '',

            headerREGISTER: [],
            headerACCESS: [],
            selectedEmp: '',
            Employee_pk: '',
            records: 0,
            params: [],
            params_dialog: null,

            dsoAccessTime: {
                type: 'list',
                selpro: 'SYS_SEL_LIST_ACCESS_NOCACHE',
            },
            dsoAccessTime2: {
                type: 'list',
                selpro: 'HR_SEL_1070020_ACCESS_NOCACHE',
            },
            dsoSearch: {
                type: 'grid',
                selpro: 'HR_SEL_1070020_EMP_NOCACHE',
            },
            dsoSearchAccess: {
                type: 'grid',
                selpro: 'HR_SEL_1070020_access_info',
            },
            dsoEmployee: {
                type: 'control',
                selpro: 'HR_SEL_1070020_EMP_INFO',
                updpro: 'hr_upd_1070020_emp_info',
            },
            dsoGetFinger: {
                type: 'process',
                updpro: 'hr_pro_1070020_get_finger',
            }
        }),

        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 245 },

        },

        created() {
            this.selectedCompany = this.user.TCO_COMPANY_PK;

        },
        mounted() {
            this.initOject();
            this.getCompanyList();
            this.getOrgList();
            this.getAccessTimeList2();
            this.createHeader();
            this.getAccessTimeList();
        },

        watch: {
            async selectedCompany(value) {
                if (value) {
                    await this.getOrgList();
                    await this.onSearch();
                }
            },
            showAccess(value) {
            },
        },

        methods: {
            initOject() {
                this.params = [
                    "_rowstatus"
                    , "THR_EMP_PK"
                    , "FINGER_COUNT"          
                    , "FINGER_INFO"            
                    , "F1"                    
                    , "F2"                    
                    , "F3"                    
                    , "F4"                    
                    , "F5"                    
                    , "F6"                    
                    , "F7"                    
                    , "F8"                    
                    , "F9"                    
                    , "F10"
                    , "CARD_ID"
                    , "ACCESS"
                    , "OPTION_USE"
                    , "ADMIN_YN"
                    , "ACCESS_TIME_GROUP_CODE"
                    , "PHOTO_PK"

                ];
                this.data = this._initObject(this.params);
            },
            /******************************ACTION*****************************************/
            async onProcessConfirm(action) {

                this.actionProcess = action;
                let promise = Swal.fire({
                    icon: 'question',
                    title: this.$t('do_you_want_to' + '_' + action.toLowerCase()),
                    showCancelButton: true,
                    confirmButtonText: this.$t("yes"),
                    cancelButtonText: this.$t("no")
                }).then((result) => {
                    if (result.isConfirmed) {
                        this.onProcess();
                    }
                });
                await promise;
            },

            onProcess() {
                if (this.actionProcess === 'UPDATE_DATA') {
                    this.onUpdateData();
                }
                if (this.actionProcess === 'DELETE_DATA') {
                    this.onDeleteData();
                }
                if (this.actionProcess === 'ENROLL_FINGER') {
                    this.onEnrollFinger();
                }
                if (this.actionProcess === 'GET_FINGER') {
                    this.onGetFinger();
                }
            },
            /******************************ACTION*****************************************/

            /******************************GET INFO*****************************************/
            async getCompanyList() {
                this.companyList = await this._getCompany();
            },

            async getOrgList() {
                
                this.orgList = await this._getOrg(this.selectedCompany);
            },

            async getAccessTimeList() {
                this.dsoAccessTime.para = [this.selectedCompany];
                const result = await this._dsoCall(this.dsoAccessTime, 'select', false)

                if (result) {
                    this.AccessTimeList = result;
                } else {
                    this.AccessTimeList = [];
                }
            },
            async getAccessTimeList2() {
                this.dsoAccessTime2.para = [this.selectedCompany];
                const result = await this._dsoCall(this.dsoAccessTime2, 'select', false)
                if (result) {
                    this.AccessList = result;
                } else {
                    this.AccessList = [];
                }
            },
            /******************************GET INFO*****************************************/

            /******************************HEADER*****************************************/
            async prepareCommonData() {

                let parentCodes = ["HR0022", "HR0217", "HR0216"];
                let listCommonCode = await this._getCommonCode2(parentCodes, this.selectedCompany);

                this.StatusList = listCommonCode[0];;
                this.StatusList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
                this.selectedStatus = this.StatusList[0].CODE;


                this.BranchList = listCommonCode[1];;
                this.BranchList.unshift({ CODE: "ALL", NAME: this.$t("select_all") });
                this.selectedBranch = this.BranchList[0].CODE;


                
                this.AccessList.unshift({ PK: "ALL", TEXT: this.$t("select_all") });
                this.selectedAccess = this.AccessList[0].PK;

                this.FingerList = [
                    { CODE: "ALL", NAME: this.$t("select_all") },
                    { CODE: "Y", NAME: this.$t("yes") },
                    { CODE: "N", NAME: this.$t("no") },
                ];
                this.selectedFinger = this.FingerList[0].CODE;

                this.TemplateList = [
                    { CODE: "ALL", NAME: this.$t("select_all") },
                    { CODE: "Y", NAME: this.$t("yes") },
                    { CODE: "N", NAME: this.$t("no") },
                ];
                this.selectedTemplate = this.TemplateList[0].CODE;

                this.PhotoList = [
                    { CODE: "ALL", NAME: this.$t("select_all") },
                    { CODE: "Y", NAME: this.$t("yes") },
                    { CODE: "N", NAME: this.$t("no") },
                ];
                this.selectedPhoto = this.PhotoList[0].CODE;

                this.OptionList = [
                    { CODE: "1", NAME: this.$t("Finger") },
                    { CODE: "4", NAME: this.$t("Card") },
                    { CODE: "5", NAME: this.$t("Card or Finger ") },
                    { CODE: "16", NAME: this.$t("Card or Face ") },
                    { CODE: "17", NAME: this.$t("Finger or Face ") },
                ];

                this.AdminList = [
                    { CODE: "N", NAME: this.$t("NO") },
                    { CODE: "Y", NAME: this.$t("YES") },
                ];
                this.selectedOption = this.OptionList[0].CODE;

            },
            async createHeader() {

                await this.prepareCommonData();

                this.headerREGISTER = [
                    { title: this.$t("full_name"), field: "FULL_NAME", editable: false, type: "", width: 200, cellclassname: this.cellClassName },
                    { title: this.$t("emp_id"), field: "EMP_ID", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("id_num"), field: "ID_NUM", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("join_dt"), field: "JOIN_DT", editable: false, type: "date", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("finger_count"), field: "FINGER_COUNT", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                     { title: this.$t("finger_infor"), field: "FINGER_INFO", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("face_template"), field: "FACE_TEMPLATE", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("card_id"), field: "CARD_ID", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: this.$t("access_group_nm"), field: "ACCESS_GROUP_NM", editable: false, type: "", width: 150, cellclassname: this.cellClassName },
                    { title: this.$t("remark"), field: "REMARK", editable: false, type: "", width: 250, cellclassname: this.cellClassName },
                ];
                this.headerACCESS = [
                    { title: this.$t("use_yn"), field: "USE_YN", editable: true, type: "boolean", width: 50 },
                    { title: this.$t("branch"), field: "BRANCH", editable: true, type: "", width: 80 },
                    { title: this.$t("access_group_nm"), field: "ACCESS_GROUP_NM", editable: true, type: "", width: 150 },
                    { title: this.$t("count_terminal"), field: "COUNT_TERMINAL", editable: false, type: "", width: 80 },

                ];

            },
            setRowNum(value) {
                this.rowNum = value;
            },

            cellClassName(row, columnfield, value, rowdata) {
                if (rowdata.STATUS == "1") {
                    return "cellModify";
                }
                if (rowdata.STATUS == "2") {
                    return "cellIsprocess";
                }

                return this.cellClassStatus(rowdata);
            },
            /******************************HEADER*****************************************/

            async onSearch() {
                let pa = [this.selectedCompany, this.selectedOrg, this.selectedStatus,  this.selectedEmp, this.selectedBranch, this.selectedAccess, this.selectedFinger , this.selectedTemplate, this.selectedPhoto];

                this.dsoSearch.para = pa;
                await this.$refs.idGrid.onSearch(this.dsoSearch);
            },

            async onSearchAccess() {
                let pa = [this.Employee_pk, this.user.THR_ABEMP_PK, this.user.TCO_COMPANY_PK];

                this.dsoSearchAccess.para = pa;
                await this.$refs.idGrid2.onSearch(this.dsoSearchAccess);
            },

            async onShowInfo(value) {
                //console.log(value);
                //console.log(value.column.datafield);
                if (value.column.datafield == "FULL_NAME" || value.column.datafield == "EMP_ID" || value.column.datafield == "ID_NUM") {
                    let datas = value.data;
                    this.Employee_pk = datas.THR_EMP_PK;

                    this.dsoEmployee.para = [this.Employee_pk];
                    const result = await this._dsoCall(this.dsoEmployee, 'select', false);
                    if (result) {
                        //console.log(result);
                        this.data = result;
                        this.drawItem(this.data.FINGER_INFO);
                        await this.onSearchAccess();
                    }
                }
            },

            async onUpdateData() {
                let txtAccess = '';
                let lstAccess = this.$refs.idGrid2.onSelectByCol("USE_YN", "Y");
                lstAccess.forEach(item =>
                    txtAccess += item.CODE + ','
                );
                //debugger
                this.data._rowstatus = "u";
                this.data.ACCESS = txtAccess;
                this.data.THR_EMP_PK = this.Employee_pk;

                this.dsoEmployee.para = [this.Employee_pk, this.user.THR_ABEMP_PK, this.user.TCO_COMPANY_PK];
                this.dsoEmployee.elname = [...this.params];
                this.dsoEmployee.data = this.data;

                const result = await this._dsoCall(this.dsoEmployee, 'update', true)
                //console.log(result);
                if (result) {
                    this.data = result;

                } else {
                    this.showNotification("danger", this.$t("error_occurs"), '');
                }
            },
            async onDeleteData() {
                //debugger
                this.data._rowstatus = "d";
                this.data.THR_EMP_PK = this.Employee_pk;

                this.dsoEmployee.para = [this.Employee_pk, this.user.THR_ABEMP_PK, this.user.TCO_COMPANY_PK];
                this.dsoEmployee.elname = [...this.params];
                this.dsoEmployee.data = this.data;

                const result = await this._dsoCall(this.dsoEmployee, 'update', true)
                //console.log(result);
                if (result) {
                    this.data = result;

                } else {
                    this.showNotification("danger", this.$t("error_occurs"), '');
                }
            },
            async onShowCommand() {
                this.$refs.TerminalCmd.dialogIsShow = true;
            },
            async onShowSetting() {
                let list = this.$refs.idGrid.onSelectedData();
                //console.log(list);
                let datas = [];
                if (list && !Array.isArray(list)) {
                    datas.push(list);
                } else {
                    datas = list;
                }
                //console.log(datas);
                //console.log(datas.filter(x => x.FINGER_COUNT === 0).length);
                if (datas) {
                    //console.log(datas.filter(x => x.FINGER_COUNT === 0 && x.PHOTO_PK === 0).length);
                    if (datas.find(x => x.MAPPING_YN === "N")) {
                        let emp = datas.find(x => x.MAPPING_YN === "N");
                        this.showNotification("danger", this.$t("emp have not mapping access " + emp.EMP_ID_NN), '', 3000);
                    }
                    // else if (datas.find(x => /*x.FINGER_COUNT === 0 &&*/ x.PHOTO_PK === 0)) {
                    //     let emp = datas.find(x => /*x.FINGER_COUNT === 0 &&*/ x.PHOTO_PK === 0);
                    //     this.showNotification("danger", this.$t("emp have not photo data " + emp.EMP_ID_NN), '', 3000);
                    // }
                    else if (datas.find(x => x.STATUS == "2")) {
                        let emp = datas.find(x => x.STATUS == "2");
                        this.showNotification("danger", this.$t("EMPLOYEE IS PROCESSING CANNOT MODIFY " + emp.EMP_ID_NN), '', 3000);
                    }
                    else {
                        this.params_dialog = list;
                        this.$refs.Terminal.dialogIsShow = true;
                    }
                }
            },

            async onEnrollFinger() {
                //console.log(this.Employee_pk);
                if (this.Employee_pk == '' || this.Employee_pk == "undefined") {
                    this.showNotification("danger", this.$t("PLEASE CHOOSE EMPLOYEE !!!"), '', 3000);
                }
                else {
                    //this.showNotification("alert", this.$t("onEnrollFinger"));
                    this.$refs.TerminalEnroll.dialogIsShow = true;
                }
            },

            async drawItem(info) {

                const self = this;
                this.canvas = this.$refs.canRef;
                this.ctx = this.canvas.getContext('2d');
                //xóa canvas cũ
                self.ctx.clearRect(0, 0, 500, 500);

                this.img = new Image();
                this.img.src = myImage;
                this.img.onload = function () {
                    //draw hand
                    self.ctx.drawImage(self.img, 0, 0, 480, 318)
                }
                //vẽ khung viền
                this.ctx.beginPath()
                this.ctx.rect(10, 30, 460, 260)
                this.ctx.lineWidth = 1
                this.ctx.strokeStyle = 'blue'
                this.ctx.stroke()


                if (info) {
                    //console.log('info:', info);
                    var finger = ["N", "N", "N", "N", "N", "N", "N", "N", "N", "N"];
                    var res = info.split(",");
                    //res = res.splice(res.length,1);
                    //console.log('res:', res);
                    res.forEach(function (item) {
                        if (item >= 1 && item <= 10) {
                            finger[item - 1] = item;
                            //console.log(finger[item - 1] + "---" + item);
                        }
                    })
                    //console.log('finger:', finger);

                    this.img_check = new Image();
                    this.img_check.src = myImage_on;
                    this.img_check.onload = function () {

                        if (finger[9] == "10") {
                            self.ctx.drawImage(self.img_check, 23, 70, 18, 15);
                        }
                        if (finger[8] == "9") {
                            self.ctx.drawImage(self.img_check, 76, 42, 18, 15);
                        }
                        if (finger[7] == "8") {
                            self.ctx.drawImage(self.img_check, 138, 40, 18, 15);
                        }
                        if (finger[6] == "7") {
                            self.ctx.drawImage(self.img_check, 188, 83, 18, 15);
                        }
                        if (finger[5] == "6") {
                            self.ctx.drawImage(self.img_check, 193, 180, 18, 15);
                        }

                        if (finger[0] == "1") {
                            self.ctx.drawImage(self.img_check, 273, 180, 18, 15);
                        }
                        if (finger[1] == "2") {
                            self.ctx.drawImage(self.img_check, 278, 83, 18, 15);
                        }
                        if (finger[2] == "3") {
                            self.ctx.drawImage(self.img_check, 328, 40, 18, 15);
                        }
                        if (finger[3] == "4") {
                            self.ctx.drawImage(self.img_check, 390, 42, 18, 15);
                        }
                        if (finger[4] == "5") {
                            self.ctx.drawImage(self.img_check, 444, 70, 18, 15);
                        }
                    }
                }
            },

            onCallBack(datas){
                this.data.FINGER_INFO = datas.FINGER_INF;
                this.data.FINGER_COUNT = datas.FINGER_COUNT;
                this.data.F1  = datas.F1 ;
                this.data.F2  = datas.F2 ;
                this.data.F3  = datas.F3 ;
                this.data.F4  = datas.F4 ;
                this.data.F5  = datas.F5 ;
                this.data.F6  = datas.F6 ;
                this.data.F7  = datas.F7 ;
                this.data.F8  = datas.F8 ;
                this.data.F9  = datas.F9 ;
                this.data.F10 = datas.F10;    
                this.drawItem(this.data.FINGER_INFO);
            },

            async onGetFinger(){
                let list = this.$refs.idGrid.onSelectedData();
                if(!!!list || list.length <= 0) return;
                //console.log(list);
                let datas = [];
                if (list && !Array.isArray(list)) {
                    datas.push(list);
                } else {
                    datas = list;
                }
                
                let pks = datas.map(q => q.PK).join(',');
                
                this.dsoGetFinger.para = [pks];
                
                const result = await this._dsoCall(this.dsoGetFinger, 'process', true)
                if(result) {
                   this.onSearch();
                }
                
            },


        }

    }



</script>
<style>
    .cellModify {
        background-color: #ffcc00 !important;
    }

    .cellIsprocess {
        background-color: #ff5050 !important;
    }
</style>
