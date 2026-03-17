<template>
<v-container fluid class="px-0 pt-0" v-resize="onResize">
    <v-row no-gutters>
        <v-col cols="12">
            <!-- Search Panel -->
            <v-row align="center" justify="center">
                <v-col cols="12">
                    <v-card outlined tile>
                        <v-container fluid>
                            <v-row dense>
                                <!-- Company -->
                                <v-col cols="2">
                                    <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK"  />
                                </v-col>
                                <!-- Biz Place -->
                                <v-col cols="2">
                                    <BaseSelect outlined :label="$t('debit_account')" v-model="selectedDebitAccount" :lstData="DebitAccountList" item-text="ACCOUNT_NAME" item-value="PK" />
                                </v-col>
                                <!-- Status -->
                                <!-- Voucher No / Seq -->
                                <v-col cols="8" class="pl-1">
                                    <v-row align="center" justify="space-between" no-gutters>
                                        <v-col md="3" >
                                            <v-row align="center" justify="space-between" no-gutters>
                                                <v-col md="6" >
                                                <BaseDatePicker outlined default :label="$t('from_date')" v-model="fromDate" />
                                                </v-col>
                                                <v-col md="6" >
                                                <BaseDatePicker outlined default :label="$t('to_date')" v-model="toDate" />
                                                </v-col>
                                            </v-row>    
                                        </v-col>
                                       
                                         <v-col md="2" class="pl-2">
                                            <BaseSelect outlined :label="$t('transfer_type')" v-model="selectedtype" :lstData="TypeList" item-text="TEXT" item-value="PK" :text_all="$t('select_all')" @change="search" />
                                        </v-col>
                                        <v-col md="2">
                                            <BaseSelect outlined :label="$t('status')" v-model="selectedStatus" :lstData="FirmStatusList" item-text="TEXT" item-value="PK" :text_all="$t('select_all')" @change="search" />
                                        </v-col>
                                       
                                        <v-col md="2" class="pl-2">
                                             <BaseSelect outlined :label="$t('by')" v-model="selectedby" :lstData="ByList" item-text="TEXT" item-value="PK" :text_all="$t('select_all')" @change="search" />
                                        </v-col>
                                         <v-col md="2" class="pl-2">
                                            <div class="d-flex justify-end">
                                                <b style="color:red"> {{total_rows}} </b> &nbsp;
                                                {{$t("rows")}} &nbsp;
                                            </div>
                                        </v-col>
                                        <v-col md="1" class="pl-2">
                                            <div class="d-flex justify-end">
                                                <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search()" :disabled="isProcessing" />
                                            </div>
                                        </v-col>
                                    </v-row>
                                </v-col>
                            </v-row>
                            <v-row dense>
                                <v-col cols="3">
                                    <v-row align="center" justify="space-between" no-gutters>
                                        
                                     </v-row>
                                 </v-col>
                              
                               
                              
                            </v-row>
                           
                         
                        </v-container>
                    </v-card>
                </v-col>
            </v-row>
            <!-- Data Table -->
            <v-row align="center" justify="center">
                <v-col cols="12" class="py-0">
                    <v-card outlined tile v-resize="onResize">
                        <DataGridView ref="dataGrid" 
                        :header="[  {  dataField: 'JIACNO',     caption: this.$t('debit_account') , allowEditing: false ,fixed:true },
                                    {  dataField: 'STATUS',     caption: this.$t('status') , allowEditing: false }, 
                                    {  dataField: 'RCVRACNO',   caption: this.$t('beneficiary_acount') , allowEditing: false },
                                    {  dataField: 'RCVRNM',   caption: this.$t('beneficiary_name') , allowEditing: false },
                                    {  dataField: 'IPBNKMN',   caption: this.$t('bank_name') , allowEditing: false },
                                    {  dataField: 'IPBNKBRC',   caption: this.$t('bank_code') , allowEditing: false },
                                    {  dataField: 'IPCURC',   caption: this.$t('currency') , allowEditing: false },
                                    {  dataField: 'JIAMT',   caption: this.$t('amount') , allowEditing: false, summaryType:'sum' ,formatFloat:'0' },
                                    {  dataField: 'JIDT',   caption: this.$t('aplicate_date') , allowEditing: false },
                                    {  dataField: 'SEND_DATE',   caption: this.$t('send_date') , allowEditing: false },
                                    {  dataField: 'RECEIVE_DATE',   caption: this.$t('receive_date') , allowEditing: false },
                                    {  dataField: 'TRANS_SOURCE',   caption: this.$t('transfer_resource') , allowEditing: false },
                                    {  dataField: 'REMARKS',   caption: this.$t('remark') , allowEditing: false },
                                    {  dataField: 'ERRMSG1',   caption: this.$t('error') , allowEditing: false },
                              
                                 ]"
                        sel_procedure="AC_SEL_6098020_2_NOCACHE" 
                        select_mode="Single" 
                        :filter_paras="[this.selectedCompany, 
                                        this.selectedtype,
                                        this.selectedStatus,
                                        this.selectedby,
                                        this.fromDate,
                                        this.toDate, 
                                        this.customer_name,
                                        this.selectedDebitAccount,
                                        this.p_cust_bank_account,
                                        this.p_cust_bankcode,
                                        ]" 
                        :is_allow_paste="false" 
                        @setDataSource="onAfterLoad"
                        :max_height="limitHeight" :filterRow="true" />
                    </v-card>
                </v-col>
            </v-row>
        </v-col>
    </v-row>

    
</v-container>
</template>

<script>
export default {
    layout: 'default',
    middleware: 'user',
    DataGridView: () => import("@/components/control/DataGridView"),

    components: {
        DatePicker: () => import("@/components/control/DatePicker"),
       
    },

    data: () => ({
        companyList: [],
        selectedCompany: null,
        DebitAccountList: [],
        selectedDebitAccount: null,
        typeList: [],
        selectedtype: null,
        selectedby: null,
        description: '',
        statusList: [],
        selectedStatus: null,
        voucherTypeList: [],
        month: "",
        fromDate: '',
        toDate: '',
        total_rows: 0,
        customer_name:"",
        p_cust_bank_account:"",
        p_cust_bankcode:"",
    }),

    created() {
        this.getListCodes()
    },
    watch: {
        month(val) {
            if (val) {
                this.fromDate = val + "01";
                this.toDate = val + this._maxDateOfMonth(val);
            }
        },
    },
    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },
        limitHeight() {
            if (this.$vuetify.breakpoint.lgAndUp) {
                return this.windowHeight - 280
            } else if (this.$vuetify.breakpoint.mdAndDown && !this.$vuetify.breakpoint.xsOnly) {
                return this.windowHeight - 450
            } else {
                return
            }
        },
        TypeList() {
            return [{
                    PK: '01',
                    TEXT: this.$t('local_banking')
                },
                {
                    PK: '02',
                    TEXT: this.$t('other_banking')
                },
                {
                    PK: '03',
                    TEXT: this.$t('oversea_banking')
                }
               
            ]
        },
        ByList() {
            return [{
                    PK: 'HR',
                    TEXT: this.$t('HR')
                },
                {
                    PK: 'AC',
                    TEXT: this.$t('Accountting')
                },
                {
                    PK: 'GWI',
                    TEXT: this.$t('Infterface')
                }
            
            ]
        },
        FirmStatusList() {
            return [{
                    PK: '01',
                    TEXT: this.$t('Waiting')
                },
                {
                    PK: '02',
                    TEXT: this.$t('Cancel')
                },
                {
                    PK: '03',
                    TEXT: this.$t('Approved - Sending')
                },
                {
                    PK: '04',
                    TEXT: this.$t('Success')
                }
                ,
                {
                    PK: '05',
                    TEXT: this.$t('Error')
                }
              
            ]
        },

               
    },

    methods: {
        async getListCodes() {
            const dso_company_list = {
                type: 'list',
                selpro: 'SYS_SEL_LIST_COMPANY',
                para: [this.user.PK]
            }
            this.companyList = await this._dsoCall(dso_company_list, 'select', false)
            this.selectedCompany = this.companyList[0].PK
            /************************************** */
           const dso_debitAcc_list = {
                type: 'list',
                selpro: 'AC_SEL_6098020_1',
                para: [this.selectedCompany]
            }
            this.DebitAccountList = await this._dsoCall(dso_debitAcc_list, 'select', false)
            this.selectedDebitAccount = this.DebitAccountList[2].PK
            /************************************** */
        },

        async search() {
           
            setTimeout(() => {
                 this.$refs.dataGrid.loadData();
            }, 1000);
        },

        onSelectionChanged({
            selectedRowKeys
        }) {
            this.selectedRowKeys = selectedRowKeys
        },
        onAfterLoad() {
            this.total_rows = this.$refs.dataGrid.getDataSource().length;
        },
        onRowDblClick({
            rowType,
            data
        }) {
            if (rowType === "data") {
                //this.currentSeq= key
                this.currentSeq = data.PK;
                // console.log(this.currentSeq);
                this.seqArray = this.$refs.dataGrid.getDataSource().map(x => x.PK)
                //console.log(this.seqArray);
                this.$refs.accountSlipDialog.dialogIsShow = true
            }
        }
    }
}
</script>
