<template>
    <v-container fluid class="px-0 pt-0">
        <v-row align="center" justify="center">
            <v-col cols="12" align="center">
                <v-card width="1000">
                    <v-card-title class="primary-gradient white--text py-1">
                        <v-spacer></v-spacer>
                        <span>{{ $t('IMPORT GENERAL DATA') }}</span>
                        <v-spacer></v-spacer>
                    </v-card-title>
                    <v-divider></v-divider>
                    <v-row>
                        <v-col cols="12" lg="3">{{ $t('import_list') }}</v-col>
                        <v-divider vertical></v-divider>
                        <v-col cols="12" lg="8" align="left" class="py-0">
                            <v-radio-group v-model="selectedImport" class="my-0 pt-2">

                                <v-radio :label="$t('import_employee_entry')" value="01" color="red"></v-radio>
                                <v-divider class="pb-2"></v-divider>

                            </v-radio-group>
                        </v-col>
                    </v-row>
                    <v-divider></v-divider>
                    <v-row>
                        <v-col cols="12" lg="3"> </v-col>
                        <v-divider vertical></v-divider>
                        <v-col cols="12" lg="8" align="left">
                            <v-row no-gutters>
                                <v-col cols="12" lg="6" v-show="selectedImport=='01'">
                                    <hr-import :label="$t('import')"
                                               :tempfile="'report/10/10/standard/tmp_1010230_import_employee_wg.xlsx'"
                                               :proc="'HR_IMP_1010230_IMPORT_EMP_WG'"
                                               :start_row="3"
                                               :add_param="imp_add_param"
                                               :validate="imp_validate"
                                               :seq="true"
                                               @onReturn="onReturn"></hr-import>
                                </v-col>
                                <!--<v-col cols="12" lg="6" v-show="selectedImport!='01'">
                                    <hr-import :label="$t('import')"
                                               :tempfile="'report/10/10/standard/1010130_print_card.xlsx'"
                                               :proc="'HR_IMP_1010220_VACCINE_STATUS'"
                                               :start_row="3"
                                               :add_param="imp_add_param"
                                               :validate="imp_validate"></hr-import>
                                </v-col>-->
                                <v-col cols="12" lg="4">
                                </v-col>
                                <v-col cols="12" lg="2">
                                </v-col>
                            </v-row>
                        </v-col>
                    </v-row>
                </v-card>
            </v-col>
        </v-row>
        <v-row align="center" justify="center" no-gutters>
            <v-col cols="1" align="center"></v-col>
            <v-col cols="8" align="center">
            </v-col>
            <v-col cols="2" align="center">
                <BaseButton btn_type="default"
                            medium
                            icon_type="confirm"
                            :btn_text="$t('APPLY')" v-bind:disabled.sync="isDisabled"
                            @onclick="acctionProcess='APPLY';onProcessConfirm('APPLY',onUpdateData)" />
            </v-col>
            <v-col cols="1" align="center"></v-col>
        </v-row>
        <v-row align="center" justify="center" no-gutters>
            <v-col cols="1" align="center"></v-col>
            <v-col cols="10" align="center">
                <BaseGridView ref='idGrid1' :headertype="1"
                              :editable="true"
                              :height="limitHeight"
                              :header="header1">
                </BaseGridView>
            </v-col>
            <v-col cols="1" align="center"></v-col>
        </v-row>
        <action-confirm v-if="actionDialog" @onCloseDialog="actionDialog = false" @onConfirm="onProcess" :action='actionProcess'></action-confirm>

    </v-container>
</template>






<script>

    import DateControlPicker from '@/components/control/DateControl';
    import DatePicker from '@/components/control/DatePicker';
    import NumberControl from '@/components/control/NumberControl.vue';
    import EmployeeDialog from '@/components/dialog/EmployeeDialog';
    import ActionConfirm from '@/components/dialog/ActionConfirmDialog';
    import HRImport from '@/components/part/10/controls/hr_import.vue';

    import Swal from 'sweetalert2/dist/sweetalert2.js'
    import 'sweetalert2/src/sweetalert2.scss'


    export default {
        layout: 'default',
        middleware: 'user',

        components: {
            'number-control': NumberControl,
            'date-picker': DatePicker,
            'date-control': DateControlPicker,
            'action-confirm': ActionConfirm,
            'employee-dialog': EmployeeDialog,
            'hr-import': HRImport,
        },

        data: () => ({

            isDisabled: true,
            isNotProcessing: true,
            isInProcessing: false,
            firstLoad: false,

            actionDialog: false,
            actionProcess: "",
            companyList: [],
            selectedCompany: '',
            selectedImport: '01',
            import_template: '',
            importStatus: '',
            //import
            imp_validate: "",
            imp_add_param: [],

            header1: [],
            key: '',
            isDisabled:false,

        }),

        watch: {
        },

        created() {
        },
        mounted() {
            this.prepareCommonData();
        },
        computed:
        {
            user: function () {
                return this.$store.getters["auth/user"];
            },
            limitHeight() { return this.windowHeight - 350 },
        },

        methods: {
            cellClassName(row, columnfield, value, rowdata) {
                if (rowdata.STATUS_IMP == "success") {
                    return "cellOn";
                }
                else {
                    return "cellOff";
                }
                return this.cellClassStatus(rowdata);
            },
            async prepareCommonData() {
                this.header1 = [
                    { title: ("emp_id"), field: "EMP_ID", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: ("id_num"), field: "ID_NUM", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: ("join_dt"), field: "JOIN_DT", editable: false, type: "date", width: 100, cellclassname: this.cellClassName },
                    { title: ("full_name"), field: "FULL_NAME", editable: false, type: "", width: 220, cellclassname: this.cellClassName },
                    { title: ("person_id"), field: "PERSON_ID", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: ("org_nm"), field: "ORG_NM", editable: false, type: "", width: 200, cellclassname: this.cellClassName },
                    { title: ("sex"), field: "SEX", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: ("access_time"), field: "ACCESS_TIME", editable: false, type: "", width: 100, cellclassname: this.cellClassName },
                    { title: ("status_imp"), field: "STATUS_IMP", editable: false, type: "", width: 300, cellclassname: this.cellClassName },

                ];
            },

            async showButton(isInprocess) {

                this.isNotProcessing = !isInprocess;
                this.isInProcessing = isInprocess;
                this.isDisabled = isInprocess;

            },
            async onReturn(p_seq) {
                console.log(p_seq);
                if (p_seq) {
                    this.key = p_seq;
                    let pa = [p_seq];
                    const dso = {
                        type: 'grid',
                        selpro: 'HR_SEL_1010230_IMP_EMP_NOCACHE',
                        para: pa
                    }
                    await this.$refs.idGrid1.onSearch(dso);
                   
                }
            },
            async onUpdateData() {
                if (this.key) {
                    let param = [this.key];
                    const dso = {
                        type: 'process',
                        updpro: 'HR_PRO_1010230_IMP_EMP',
                        para: param
                    }
                    //const result = this._dsoCall(dso, 'process', false);
                    const result = await this.onProcessTask('HR_PRO_1010230_IMP_EMP', param);

                    //console.log(result)
                    //await this.$nextTick(() => {
                    if (result>0) {
                        this.showNotification("success", this.$t("aplly_success_pls_check_data"), "");
                        this.isDisabled = true;
                        }
                        else {
                        this.showNotification("danger", this.$t("apply_error_pls_check_data"), "");
                        }
                    //});
                }
                
            },

            async onProcessTask(proc, params) {
                let rtn = -1;
                const dso = {
                    type: 'process',
                    updpro: proc,
                    para: params
                }

                const result = await this._dsoCall(dso, 'process', false)
                if (result) {
                    const rtn = result[0].RTN;
                    return rtn;
                }
            },
        }
    }
</script>
<style>
    .cellOff {
        background-color: #999966 !important;
    }

    .cellOn {
        background-color: #34eb64 !important;
    }
</style>