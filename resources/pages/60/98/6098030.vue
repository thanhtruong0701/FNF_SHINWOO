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
                                <v-col cols="3">
                                    <BaseSelect outlined :label="$t('company')" v-model="selectedCompany" :lstData="companyList" item-text="TEXT" item-value="PK"  />
                                </v-col>
                                <!-- Biz Place -->
                                <v-col cols="2">
                                    <BaseSelect outlined :label="$t('debit_account')" v-model="selectedDebitAccount" :lstData="DebitAccountList" item-text="ACCOUNT_NAME" item-value="PK" />
                                </v-col>
                                <v-col cols="7" class="pl-1">
                                    <v-row align="center" justify="space-between" no-gutters>
                                         <v-col md="2" class="pl-2">
                                            <BaseDatePicker outlined start :label="$t('from_date')" v-model="fromDate" />
                                        </v-col>
                                        <v-col md="2">
                                            <BaseDatePicker outlined default :label="$t('to_date')" v-model="toDate" />
                                        </v-col>
                                       <v-col md="2">
                                            <BaseSelect outlined :label="$t('transaction_type')" v-model="lst_transaction_type" :lstData="TranTypeList" item-text="TEXT" item-value="PK" :text_all="$t('select_all')"/>
                                        </v-col>
                                        <v-col md="4">
                                            <BaseInput outlined :label="$t('sender_receiver_name')" v-model="sender_receiver_name" @keyPressEnter="search" />
                                        </v-col>
                                         
                                        <v-col md="2" class="pl-2">
                                              <div class="d-flex justify-end">
                                        <BaseButton icon_type="search" :btn_text="$t('search')" @onclick="search()" :disabled="isProcessing" />
                                    </div>
                                        </v-col>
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
                        :header="[  {  dataField: 'TRX_DT',     caption: this.$t('transaction_date') , allowEditing: false , bgColor: this.bgColor1}, 
                                    {  dataField: 'TRX_TIME',   caption: this.$t('time') , allowEditing: false },
                                    {  dataField: 'IP_JI_G',   caption: this.$t('transfer_type') , allowEditing: false , bgColor: this.bgColor2},
                                    {  dataField: 'ACNO',   caption: this.$t('account_no') , allowEditing: false },
                                    {  dataField: 'CCY_C',   caption: this.$t('currency') , allowEditing: false },
                                    {  dataField: 'TRX_BEF_BLC',   caption: this.$t('before_transfer') , allowEditing: false  ,formatFloat:'0'},
                                    {  dataField: 'RECEIVE_AMT',   caption: this.$t('receive_amount') , allowEditing: false, summaryType:'sum' ,formatFloat:'0', bgColor: this.bgColor1 },
                                    {  dataField: 'PAY_AMT',   caption: this.$t('pay_amount') , allowEditing: false, summaryType:'sum' ,formatFloat:'0' , bgColor: this.bgColor2},
                                    {  dataField: 'TRX_AFT_BLC',   caption: this.$t('after_transfer') , allowEditing: false ,formatFloat:'0'},
                                    {  dataField: 'RCV_NM',   caption: this.$t('send_receive_name') , allowEditing: false },
                                    {  dataField: 'SEQ',   caption: this.$t('seq') , allowEditing: false },
                                    {  dataField: 'DEP_TRX_MEMO_CTT',   caption: this.$t('note') , allowEditing: false },
                                   
                              
                                 ]"
                        sel_procedure="AC_SEL_6098030_1_NOCACHE" 
                        select_mode="Single" 
                        :filter_paras="[this.selectedCompany, 
                                        this.fromDate,
                                        this.toDate, 
                                        this.sender_receiver_name,
                                        this.lst_transaction_type,
                                        this.selectedDebitAccount,
                                        ]" 
                        :is_allow_paste="false" :max_height="limitHeight"  @setDataSource="onAfterLoad" :filterRow="true" @selection-changed="onSelectionChanged" />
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
        lst_transaction_type: null,
        month: "",
        fromDate: '',
        toDate: '',
        sender_receiver_name:"",
        bgColor1: "#9FC5E8",
        bgColor2: "#FCE5CD" ,
    }),
    /****created************************* */
    created() {
        this.getListCodes()
    },
    /****watch************************* */
    watch: {
        month(val) {
            if (val) {
                this.fromDate = val + "01";
                this.toDate = val + this._maxDateOfMonth(val);
            }
        },
    },
    /****computed************************* */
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
        
        TranTypeList() {
            return [{
                    PK: '1',
                    TEXT: this.$t('Receive')
                },
                {
                    PK: '2',
                    TEXT: this.$t('Send')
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
            this.$refs.dataGrid.loadData();
            setTimeout(() => {
                this.$refs.dataGrid.instance.clearSelection();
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
