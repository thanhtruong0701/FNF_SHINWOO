<template>
<v-container fluid class="px-0 pt-2" v-resize="onResize">
    <v-row align="center" justify="space-between" no-gutters>
        <v-col md="12" sm="12" lg="12" cols="12" class="d-flex align-center">
            <v-select persistent-hint hide-details dense v-model="modelSearch.FACTORY" :items="itemFactory" item-text="CODEDESC" item-value="CODEKEY" :label="$t('factory')" :disabled="isProcessing" class="pr-2" />
            <v-select persistent-hint hide-details dense v-model="modelSearch.DATE" :items="itemDate" item-text="CODEDESC" item-value="CODEKEY" :label="$t('date')" placeholder=" " :disabled="isProcessing" class="pr-2" />
            <date-picker :inputValue="modelSearch.FROM_DT" :label="$t('from_dt')" @returnValue="modelSearch.FROM_DT = $event" :disabled="isProcessing" class="pr-2"></date-picker>
            <date-picker :inputValue="modelSearch.TO_DT" :label="$t('to_dt')" @returnValue="modelSearch.TO_DT = $event" :disabled="isProcessing" class="pr-2"></date-picker>
            <v-text-field persistent-hint hide-details dense clearable :label="$t('po_so_no')" v-model="modelSearch.SLIP_NO" placeholder=" " :disabled="isProcessing" class="pr-2" />
            <v-text-field persistent-hint hide-details dense readonly clearable :label="$t('bill_to_name')" v-model="modelSearch.BILL_TO_NAME" @click:clear="onClearBillTo" @dblclick="onClickLabel('BILL_TO')" :placeholder="$t('doubleclick_to_get_data')" :disabled="isProcessing" class="pr-2" />
            <v-select persistent-hint hide-details dense v-model="modelSearch.DELIVERY" :items="itemDelivery" item-text="CODEDESC" item-value="CODEKEY" :label="$t('delivery')" placeholder=" " :disabled="isProcessing" class="pr-2" />
            <v-select persistent-hint hide-details dense v-model="modelSearch.CLOSEYN" :items="itemCloseYN" item-text="CODEDESC" item-value="CODEKEY" :label="$t('closeyn')" placeholder=" " :disabled="isProcessing" class="pr-2" />
            <v-btn icon tile :color="currentTheme" @click="onSearch" :disabled="isProcessing">
                <v-icon>mdi-magnify</v-icon>
            </v-btn>
            <v-btn icon tile :color="currentTheme" @click="onClose" :disabled="isProcessing" :title="$t('close')"
            v-show="isShowCloseBtn"
            >
                <v-icon>mdi-alpha-l-box </v-icon>
            </v-btn>
            <v-btn icon tile :color="currentTheme" @click="onUnClose" :disabled="isProcessing" :title="$t('unclose')"
            v-show="isShowCloseBtn?false:true"
            >
                <v-icon>mdi-alpha-u-box </v-icon>
            </v-btn>
             
              <v-dialog v-model="dialog" max-width="1500">
                    <template v-slot:activator="{ on, attrs }">                   
                    <v-btn small :disabled="isProcessing" v-bind="attrs" v-on="currentSelectedRowKeys==0?'':on" @click.native="onViewDetail" 
                     :title="$t('view_detail')">
                     <v-icon>mdi-details</v-icon> 
                    </v-btn>
                    </template>
                    <v-card outlined tile v-resize="onResize">
                        <v-card-title class="headline grey lighten-2">{{$t('sale_order_detail')}} </v-card-title>
                        <v-container fluid class="pt-0">
                        <salteOrder ref="dialogTest" > </salteOrder>
                        </v-container>
                        </v-card>     
                </v-dialog>
        </v-col>

    </v-row>

    <v-row cols="12">
        <DataGridView ref="gridContainer" :header="[
       {  dataField: 'CLOSE_YN',  caption: this.$t('close_yn'),  width: '100'  , allowEditing: false },
       {  dataField: 'SLIP_NO',  caption: this.$t('slip_no_po'),  width: '100'  , allowEditing: false },
       {  dataField: 'ORDER_DT',  caption: this.$t('order_date') , allowEditing: false , dataType: 'date' },
       {  dataField: 'CUST',  caption: this.$t('bill_to') , allowEditing: false},
       {  dataField: 'STATUS',  caption: this.$t('order_status') , allowEditing: false},
       {  dataField: 'ITEMS',  caption: this.$t('items') , allowEditing: false},
       {  dataField: 'ORD_QTY',  caption: this.$t('ord_qty') , allowEditing: false },
       {  dataField: 'ITEM_AMOUNT',  caption: this.$t('order_amt') , allowEditing: false , formatFloat:2 },
       {  dataField: 'TOTAL_AMOUNT',  caption: this.$t('total_amt') , allowEditing: false , formatFloat:2 },
       {  dataField: 'DELI_QTY',  caption: this.$t('deli_qty') , allowEditing: false},
       {  dataField: 'DELI_AMT',  caption: this.$t('deli_amt') , allowEditing: false , formatFloat:2},
       {  dataField: 'DESCRIPTION',  caption: this.$t('description') , allowEditing: false}       
        ]

        " sel_procedure="LG_SEL_2010195" :upd_procedure.sync="pro_exec" select_mode="Multiple" :update_paras="['TLG_SA_SALEORDER_M_PK','CLOSE_YN','TLG_CO_SALEORDER_M_PK']" :auto_load="false" :max_height="limitHeight" :filter_paras="[this.modelSearch.FACTORY,
        this.modelSearch.DATE,
        this.modelSearch.FROM_DT,
        this.modelSearch.TO_DT,
        this.modelSearch.SLIP_NO,
        this.modelSearch.DELIVERY,
        this.modelSearch.BILL_TO_ID,
        this.modelSearch.CLOSEYN]" @onSelectionChanged="onSelectionChangedTest" />

    </v-row>
 <billto-dialog ref="billtoDialog" @callBackData="mappingBillTo" />
    
</v-container>
</template>

   
    

<script>
import {
    DxTreeList,
    DxSelection,
    DxColumn
} from 'devextreme-vue/tree-list'
import DatePicker from '@/components/control/DatePicker'
import DeleteDialog from '@/components/dialog/DeleteDialog'
import DataGridView from '@/components/control/DataGridView'
import PartnerDialog from '@/components/dialog/PartnerDialog'

import {
    exportDataGrid
} from 'devextreme/excel_exporter';
import saveAs from 'file-saver';
import ExcelJS from 'exceljs';
import salteOrder from '@/pages/20/10/2010020';


export default {
    layout: 'default',
    middleware: 'user',
    components: {
        DxTreeList,
        DxSelection,
        DxColumn,
        DeleteDialog,
        'date-picker': DatePicker,
        DynamicDialog: () => import("@/components/dialog/DynamicDialog"),
        DataGridView,
        'billto-dialog': PartnerDialog,
        salteOrder

    },

    data: () => ({
        lstCompany: null,
        isRendering: false,
        isProcessing: false,
        lstSpecGrp: [],
        selectedRowKeys: null,
        lstSpec: [],
        masterPK: null,
        procedure_upd: ['lg_upd_2010195', 'LG_UPD_2010195_1'],
        pro_exec: '',
        modelSearch: {
            FACTORY: '',
            DATE: '',
            FROM_DT: '',
            TO_DT: '',
            SLIP_NO: '',
            BILL_TO_NAME: '',
            BILL_TO_PK: '',
            BILL_TO_ID: '',
            DELIVERY: '',
            CLOSEYN: ''
        },
        dataArrayList: [],
        itemFactory: [],
        itemDate: [],
        itemDelivery: [],
        itemCloseYN: [],
        dialogIsShow: false,
        selectedRowsData: [],
        isShowCloseBtn:true,
        dialog:false,
        currentSelectedRowKeys:[]
    }),

    computed: {
        user() {
            return this.$store.getters["auth/user"]
        },

        limitHeight() {
            switch (this.$vuetify.breakpoint.name) {
                case 'xl':
                    return this.windowHeight * 0.82
                    break;
                case 'lg':
                    return this.windowHeight * 0.82
                    break;
                default:
                    return this.windowHeight * 0.82
            }
        },

    },

    created() {
        this.lstCompany = this.user.TCO_COMPANY_PK

    },
    mounted() {
        this.InnitList()
    },
    watch: {
        "modelSearch.CLOSEYN"(value)
        {           
            if(value == "N")
            {
                this.isShowCloseBtn = true
            }
            else
            {
                this.isShowCloseBtn = false
            }
            this.onSearch()          
        }

    },

    methods: {
        onSearch() {            
            this.$refs.gridContainer.loadData()           
        },

        async InnitList() {
            const promises = [
                this.getList([this.user.PK]),
            ];
            await Promise.all(promises);

        },

        async getList(params) {
            const dso = {
                type: "list",
                selpro: "LG_SEL_2010195_LST",
                para: params
            };
            const result = await this._dsoCall(dso, "select", false);
            if (result) {
                this.dataArrayList = result;

                this.itemFactory = this.dataArrayList.filter((x) => x.VAL1 === 'FACTORY')

                this.itemDate = this.dataArrayList.filter((x) => x.VAL1 === '2010195_1')
                this.itemDelivery = this.dataArrayList.filter((x) => x.VAL1 === '2010195_2')
                this.itemCloseYN = this.dataArrayList.filter((x) => x.VAL1 === '2010195_2')
                this.itemDelivery.push({
                    CODEKEY: '',
                    CODEDESC: this.$t('all'),
                    VAL1: '2010195_2',
                    DEF_YN: 'Y'
                })                

                if (this.itemDate.filter((x) => x.DEF_YN === 'Y').length > 0) {
                    this.modelSearch.DATE = this.itemDate.filter((x) => x.DEF_YN === 'Y')[0].CODEKEY
                }

                if (this.itemDelivery.filter((x) => x.DEF_YN === 'Y').length > 0) {
                    this.modelSearch.DELIVERY = this.itemDelivery.filter((x) => x.DEF_YN === 'Y')[0].CODEKEY
                }
                this.modelSearch.CLOSEYN = 'N'

                this.modelSearch.FROM_DT = this._plusdate(this.modelSearch.TO_DT, "", "d", -30);

            } else {
                this.dataArrayList = [];
            }

        },

        onClearBillTo() {
            this.modelSearch.BILL_TO_PK = "";
            this.modelSearch.BILL_TO_ID = "";
            this.modelSearch.BILL_TO_NAME = "";
        },

        onClickLabel(obj) {
            switch (obj) {
                case 'BILL_TO':                
                    this.$refs.billtoDialog.dialogIsShow = true;
                    break;
            }
        },

        mappingBillTo(item) {
            if (item) {
                this.modelSearch.BILL_TO_PK = item.PK;
                this.modelSearch.BILL_TO_ID = item.PARTNER_ID;
                this.modelSearch.BILL_TO_NAME = item.PARTNER_ID + " - " + item.PARTNER_NAME;
            }
        },

        onSelectionChangedTest( e ) {            
            this.selectedRowsData = e.selectedRowsData;   
            this.currentSelectedRowKeys = e.currentSelectedRowKeys;            
        },

        onClose() {                                 
              this.selectedRowsData.forEach((element) => {
                    element._rowstatus = "u";                   
                });                   
            this.pro_exec = this.procedure_upd[0]          
             this.$refs.gridContainer.saveData()
        },

        onUnClose() {
             this.selectedRowsData.forEach((element) => {
                    element._rowstatus = "u";                   
                });                   
            this.pro_exec = this.procedure_upd[1]
             this.$refs.gridContainer.saveData()
        },

        onViewDetail()
        {      
          let pk = ''
          if(this.currentSelectedRowKeys.length >0)
          {
              pk = this.selectedRowsData.filter((x) => x.UNIQUEID === this.currentSelectedRowKeys[0])[0].TLG_CO_SALEORDER_M_PK
          }   
          else 
          {
              return
          }       
          this.$refs.dialogTest.isShowLeft=true         
          this.$refs.dialogTest.modelMaster.PK = pk
          this.$refs.dialogTest.DSO_210020_1('select');
          this.$refs.dialogTest.DSO_GRD_2010020_2('select');
          this.$refs.dialogTest.isProcessing = false
          this.$refs.dialogTest.isPopYN=true
          this.$refs.dialogTest.onShowLeft()
        }

    }

};
</script>
