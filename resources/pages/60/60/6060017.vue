<template>
  <v-container fluid class="pa-0">
    <v-row no-gutters>
      <v-col cols="12">
        <!-- Search Panel -->
        <v-row align="center" justify="center">
          <v-col cols="12">
            <v-card  tile>
              <v-container fluid class="py-1">
                <v-row dense align="center" justify="space-between">
                  <!-- Company -->
                  <v-col lg="2" sm="6" cols="12">
                    <BaseSelect :label="$t('company')" outline v-model="lstCompany" :lstData="companyList" item-text="TEXT" item-value="PK"  @change="onChangeCompany" />
                  </v-col>
                  <v-col lg="2" cols="12">
                    <BaseSelect :label="$t('biz_place')" v-model="lstBiz_Place" :lstData="bizPlaceList" item-text="TEXT" item-value="PK" />

                  </v-col>  
                  <!-- Proposed From/To -->
                  <v-col lg="2" sm="12" cols="12" class="d-flex align-center">
                    <date-picker :label="$t('date_from')" @returnValue="transDateFrom = $event"></date-picker>
                    <div class="mx-1"></div>
                    <date-picker :label="$t('date_to')" @returnValue="transDateTo = $event"></date-picker>
                  </v-col>
                  <!-- Customer -->
                  <v-col lg="1" cols="12">
                      <v-text-field clearable dense hide-details  :label="$t('serial_no')" v-model="txtSerial_No"  ></v-text-field>
                  </v-col>
                  <v-col lg="1" cols="12">
                    <BaseSelect :label="$t('status_create')" v-model="lstStatus_Create" :lstData="statusCreateList" item-text="NAME" item-value="CODE" />
                          <!-- <v-select dense  hide-details  item-value="CODE" item-text="NAME" :label="$t('status_create')" :items="statusCreateList" v-model="lstStatus_Create" ></v-select> -->
                  </v-col>
                  <!-- Buttons -->
                  <v-col lg="4" sm="6" cols="12" class="text-sm-right text-center">
                    <div class="d-flex justify-end">
                       <BaseButton icon_type="search" :btn_text="$t('search')" :disabled="false" @onclick="onSearch()" />
                       <BaseButton icon_type="add_new" :btn_text="$t('btn_add')" :disabled="false"  @onclick="addNewMaster()"  />
                        <BaseButton icon_type="update" :btn_text="$t('update')" :disabled="false" @onclick="onSaveMaster()" />
                        <BaseButton icon_type="delete" :btn_text="$t('delete')" :disabled="false" @onclick="openDeleteDialog()" />
                    </div>  
                  </v-col>
                </v-row>
              </v-container>
            </v-card>
          </v-col>
        </v-row>
        <!-- Tabs & Tab Contents -->
        <v-row no-gutters align="center" justify="start" class="mb-2" >
          <v-col cols="12">
              <DxDataGrid column-resizing-mode="widget"
                ref="gridSearch"  :data-source="dxg_gridSearch" 
                :allow-column-resizing="true" 
                :cache-enabled="false" 
                :column-auto-width="true" 
                :columns="deInquiryHeaders" 
                :height="limitHeight" 
                :loadPanel="{ enabled: isProcessing, text: $t('is_loading') }" 
                :no-data-text="$t('no_data')" 
                :selection="{ mode: 'single' }" 
                :show-borders="true" 
                :show-column-lines="true" 
                :onCellPrepared="onCellPrepared"
                @row-updated="checkUpdatedItem"
                @selection-changed="onSelectionChanged"
                @cellPrepared="OnRowPrepared" 
                :show-row-lines="true">
                  <DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
                  <DxKeyboardNavigation :edit-on-key-press="true" />
                  <template #active-template="{ data }">
                      <input class="mx-2" type="checkbox" :checked="data.value === 'Y' ? true : false"  @change="valueChanged($event.target.checked, data.column.dataField, data.data.PK)"> 
                  </template>
              </DxDataGrid> 
          </v-col>
        </v-row>
      </v-col>
    </v-row>
    <delete-dialog ref="deleteDialog" :deleteProps="deleteProps" @returnDeletedItem="removeDeletedItem"></delete-dialog>
    <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="mappingPLUnit"  ></cost-center-dialog>
    <account-dialog ref="accountDialog" @returnAccountInfo="handleReturnedAccount"></account-dialog>
    <dynamic-dialog ref="directInDialog" :autoSearch="true" :dialogTitle="dialogTitle" :codeLabel="$t('code')" :nameLabel="$t('name')" :procedure="'AC_SEL_DIRECT_INDIRECT_CODE'" :moreParas="moreParas" @returnData="handleReturnedCode"></dynamic-dialog>
  </v-container>
</template>

<script>
const findValueDeep = require('deepdash/findValueDeep');
export default {
  layout: 'default',
  middleware: 'user',

  components: {
    DatePicker:    ()    => import("@/components/control/DatePicker"),
    AccountDialog: ()    => import("@/components/dialog/AccountDialog"),
    partnerDialog: ()    => import("@/components/dialog/PartnerEiDialog"),
    DynamicDialog: ()    => import("@/components/dialog/DynamicDialog"),
    CostCenterDialog: () => import("@/components/dialog/CostCenterDialog"),
    DeleteDialog:  ()    => import("@/components/dialog/DeleteDialog"),
  },
  data: () => ({
    lstStatus_Create:'',
    statusCreateList:[],
    txtSerial_No:'',
    txtCustomer_NM:'',
    txtCustomer_Pk:'',
    txtPL_NM:'',
    txtInvoice_No:'',
    lstReport_Type:'',
    txtPL_CD:'',
    txtPL_PK:'',
    companyList: [],
    lstCompany: null,
    voucherNo: '',
    seq: '',
    languageList: [],
    selectedLang: '',
    status: '2',
    transDateFrom: '',
    transDateTo: '',
    accCodeType: null,
    PK: '',
    inPK: '',
    in: '',
    dialogTitle: '',
    codeType: null,
    moreParas: [],
    dxg_gridSearch:[],
    selectedItemKeys: [],
    focusedRowKeyMaster: "",
    tab: null,
    dailyEntryInquiryList: [],
    cashFlowAmtDirectList: [],
    cashFlowAmtIndirectList: [],
    dailyEntryACCDList: [],
    dailyEntryPartnerList: [],
    invoiceTypeList:[],
    selectedItemKeysMaster:[],
    deleteProps: {},
    beforeDataUpdate: [],
    bizPlaceList:[],
    lstBiz_Place:'',
    typeInvoiceList: [],
    serialNoList : []
  }),

  created() {
    this.getListCodes()
  },

  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeight() { if(this.$vuetify.breakpoint.smAndUp) 
                        {  return   570}  },// this.windowHeight },
    deInquiryHeaders() {
      const self = this;
      return [
      {   
        dataField: "PK", 
        width:0,
        caption: this.$t('pk') 
      },
      { 
        dataField: "TEI_TEMPLATE_PK", 
        width:0,
        caption: this.$t('tei_template_pk') 
      },     
      { 
        dataField: "INVOICE_TYPE", 
        width:300,
        caption: this.$t('invoice_type'),
        lookup: {
                displayExpr: "NAME",
                valueExpr: "CODE",
                dataSource: this.invoiceTypeList
                }
      },
      { 
        dataField: "FORM_NO", 
        caption: this.$t('form_no') 
      },
      { 
        dataField: "SERIAL_NO_2", 
        caption: this.$t('serial_no_2'),
        width:200,
        lookup: {
                displayExpr: "NAME",
                valueExpr: "CODE",
                dataSource: this.serialNoList
                }
        
      },
      { 
        dataField: "SERIAL_NO", 
        caption: this.$t('serial_no'),
        width:80 
      },
      { 
        dataField: "INV_QTY", 
        caption: this.$t('inv_qty'),
        width:80,
          customizeText: function({ value }) {
                    return `${self._formatNumber(value,2)}`;
                } 
      },
      { 
        dataField: "FROM_NO", 
        caption: this.$t('from_no') ,
        width:80
      },
      { 
        dataField: "TO_NO", 
        caption: this.$t('to_no'),
        width:80 
      },
      { 
        dataField: "REMAIN_QTY", 
        caption: this.$t('remain_qty'),
        width:0,
         customizeText: function({ value }) {
                    return `${self._formatNumber(value,2)}`;
                } 
      },
      { 
        dataField: "FROM_DT", 
        dataType: "date",        
        caption: this.$t('from_dt'),
        //format: this.curLang.DATE_FORMAT,
        width:120 
      },
      { 
        dataField: "TO_DT", 
         dataType: "date",
        caption: this.$t('to_dt'),
        //format: this.curLang.DATE_FORMAT,
        width: 80
      },
      { 
        dataField: "STATUS", 
        caption: this.$t('status'),
        lookup: {
                displayExpr: "NAME",
                valueExpr: "CODE",
                dataSource: this.statusCreateList
                }
      },
      { 
        dataField: "TCO_BUSPLACE_PK", 
        caption: this.$t('biz_place') ,
        lookup: {
                displayExpr: "TEXT",
                valueExpr: "PK",
                dataSource: this.bizPlaceList
                }
      },
      { 
        dataField: "REMARKS", 
        caption: this.$t('remarks')
      },
      { 
        dataField: "USE_YN", 
        dataType: "boolean",
        editCellTemplate: "active-template",
        cssClass: "cell-align-center",
        caption: this.$t('use_yn')
      },
      { 
        dataField: "DO_YN", 
        dataType: "boolean",
        editCellTemplate: "active-template",
        cssClass: "cell-align-center",
        caption: this.$t('do_yn')
      },
      { 
        dataField: "OS_YN", 
        dataType: "boolean",
        editCellTemplate: "active-template",
        cssClass: "cell-align-center",
        caption: this.$t('os_yn')
      },
      { 
        dataField: "EINVOICE_YN", 
        caption: this.$t('einvoice_yn'),
        lookup: {
                displayExpr: "NAME",
                valueExpr: "CODE",
                dataSource: this.typeInvoiceList
                }
      },
      { 
        dataField: "ORD", 
        caption: this.$t('ord')
      },
      { 
        dataField: "TCO_COMPANY_PK", 
        width:0,
        caption: this.$t('tco_company_pk') 
      }
      ]
    }
  },

  methods: {
    async getListCodes() {
       const result = await this._getCompanyByUser(this.user.PK);
            if (result) {
                this.companyList = result;
                this.lstCompany = this.companyList[0].PK
            }


      const dso_bizplace_list = { type: 'list', selpro: 'SYS_SEL_BIZ_PLACE_V2', para: [ this.lstCompany, this.user.PK ] }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false) 
      if(this.bizPlaceList.length > 0)
      {
        this.lstBiz_Place = this.bizPlaceList[0].PK
      }
      

      const dso_status_list = { type: 'list', selpro: 'AC_GET_STATUS_CREATE_EI_NC', para: [ this.lstCompany ] }
      this.statusCreateList = await this._dsoCall(dso_status_list, 'select', false)
      this.lstStatus_Create = "ALL"

      const dso_invoice_type = { type: 'list', selpro: 'AC_GET_COMMONCODE_EI_NO_CACHE', para: [this.lstCompany,'ACEI0090' ] }
      this.invoiceTypeList = await this._dsoCall(dso_invoice_type, 'select', false)

      const parentCodes = [
        "ACBG0181",
        "ACEIS030"
      ];
      const results = await this._getCommonCode2(
        parentCodes,
        this.user.TCO_COMPANY_PK
      );
      if (results.length) {

        this.typeInvoiceList = results[0]; //ACBG0181
        this.serialNoList = results[1]; 

      }

    },
     
    onSearch()
      { 
       
        this.search();
      },
     async search() {
      let pa = [];
          pa = [    
                this.lstCompany,
                this.lstBiz_Place,
                this.transDateFrom.replace("-", "").replace("-", ""),
                this.transDateTo.replace("-", "").replace("-", ""),
                this.txtSerial_No,
                this.lstStatus_Create
           ];
        //alert(this.fromDate); 
      const dso = {
        type: "grid",
        selpro: "AC_SEL_6060017_ISSUE_INV_NC",
        para: pa //type array[]
      };
      this.dxg_gridSearch = await this._dsoCall(dso, "select", false);
    },
    addNewMaster() {
      //this.$refs.gridSearch.instance.addRow(); 
      //const time = new Date();
      this.dxg_gridSearch.unshift({
                  _rowstatus: "i",
                  PK: "",
                  TEI_TEMPLATE_PK: '', 
                  INVOICE_TYPE: '', 
                  FORM_NO: '', 
                  SERIAL_NO: '', 
                  INV_QTY:'0', 
                  FROM_NO:'', 
                  TO_NO:'',  
                  REMAIN_QTY:'', 
                  FROM_DT:'',//moment(String(time)).format('YYYYMMDD'), 
                  TO_DT:'', 
                  TCO_BUSPLACE_PK:this.lstBiz_Place, 
                  REMARKS:'', 
                  USE_YN:'Y', 
                  TCO_COMPANY_PK:this.lstCompany

                });  
    },
 
    onSaveMaster() {
      //alert('a')
      this.save()

    },
    async save(searchParams) {
      this.$refs.gridSearch.instance.saveEditData();
       this.$refs.gridSearch.instance.refresh();
      const dso = {
        type: "grid",
        selpro: "AC_SEL_6060017_ISSUE_INV_NC",
        updpro: "AC_UPD_6060017_ISSUE_INVOICE",
        para: [ this.lstCompany,
                this.lstBiz_Place,
                this.transDateFrom.replace("-", "").replace("-", ""),
                this.transDateTo.replace("-", "").replace("-", ""),
                this.txtSerial_No,
                this.lstStatus_Create],
        elname: [   "_rowstatus",  
                    "PK",  
                    "TEI_TEMPLATE_PK", 
                    "INVOICE_TYPE", 
                    "FORM_NO", 
                    "SERIAL_NO_2",
                    "SERIAL_NO", 
                    "INV_QTY", 
                    "FROM_NO", 
                    "TO_NO",  
                    "REMAIN_QTY", 
                    "FROM_DT", 
                    "TO_DT", 
                    "STATUS", 
                    "TCO_BUSPLACE_PK", 
                    "REMARKS", 
                    "USE_YN", 
                    "TCO_COMPANY_PK",
                    "DO_YN",
                    "OS_YN",
                    "EINVOICE_YN",
                    "ORD"
                  ],
        data: this.dxg_gridSearch
        
      }
      this.dxg_gridSearch = await this._dsoCall(dso, 'update', true);
      //this.calculateCellExtPrice();
    },
    handleReturnedAccount(data) {
     
    },
    mappingPLUnit(item) {
          this.txtPL_PK  = item.PK;
          this.txtPL_CD  = item.CODE;
          this.txtPL_NM  = item.NAME;
        },
    openPartnerDialog() {
      this.$refs.partnerDialog.dialogIsShow = true;
    },
    openPLUnitDialog() {
       this.$refs.refPLCenter.dialogIsShow = true;
    },
    openCodeDialog(type) {
      this.$refs.directInDialog.dialogIsShow = true
      this.codeType = type
      if(type === 'direct') {
        this.dialogTitle = this.$t('direct_code')
        this.moreParas = [ 'EACAB022' ]
      } else {
        this.dialogTitle = this.$t('indirect_code')
        this.moreParas = [ 'EACAB026' ]
      }
    },
     openDeleteDialog() {
      console.log(this.selectedItemKeysMaster);
      if(!this.selectedItemKeysMaster) {
        return this.showNotification('danger', this.$t('alert'), this.$t('please_choose_a_node_first'))
      }
      this.$refs.deleteDialog.dialogIsShow = true
      this.deleteProps = {
        proc: "AC_UPD_6060017_ISSUE_INVOICE",
        para: [
          "d",  
          this.selectedItemKeysMaster[0].PK, ,  
            "", 
            "", 
            "", 
            "",
            "", 
            "", 
            "", 
            "",  
            "", 
            "", 
            "", 
            "", 
            "", 
            "", 
            "", 
            "",
            "",
            "",
            "" ],
         
      }
     
    },
    onCellPrepared({ column, cellElement, rowType }) {
      if (rowType === "data" &&  column.dataField === "SERIAL_NO" || column.dataField === "STATUS" || column.dataField === "FROM_DT" || column.dataField === "TO_DT") {  
        cellElement.style.textAlign = 'center';
      }
     /* if (rowType === "data" && column.dataField === "SERIAL_NO") {
        cellElement.style.textAlign = 'center';
        
      }*/
    },
    selectionChanged(data) {
      this.selectedItemKeysMaster = data.selectedRowKeys
      this.focusedRowKeyMaster = this.selectedItemKeysMaster[0].PK
    },
     _onSelectionChanged(e) {
      this.selectedDatas = e.selectedDatas;
      this.selectedRows = e;

      this.$emit("onSelectionChanged", e);
    },
     onSelectionChanged({ selectedRowKeys }) {
      this.selectedItemKeysMaster = selectedRowKeys;
    },
    removeDeletedItem(deletedItemPK, arrayName) {
      if(deletedItemPK && arrayName) {
        findValueDeep(
          this[arrayName],
          (value, index, parent) => {
            if(value && value.PK === deletedItemPK) {
              if(parent.children) {
                parent.children.splice(index, 1)
              } else {
                parent.splice(index, 1);
              }
            }
          },
          { childrenPath: 'children' }
        )
        this.initBlank();
      }
       this.onSearch();
    },
      valueChanged(e, colName, rowPK) {
      const newValue = e ? 'Y' : 'N'
      this.changeValue(newValue, colName, rowPK, true)
    },
    changeValue(value, key, pk, isModified) {
      this.dxg_gridSearch.map((item, index) => {
        if(item.PK === pk) {
          this.$set(item, key, value)
          if(isModified && item.PK && item._rowstatus !== "i") {
            item._rowstatus = "u"
          }
        }
      })
    },
    OnRowPrepared(e)
        {      
          if(e.rowType === "header")
          {           
            e.cellElement.style.textAlign = 'center'
          }                                             
      },
    checkUpdatedItem(data) {
      console.log(data)
      if (!data.cancel) {
        if (data.data._rowstatus !== "i") {
          data.data._rowstatus = "u";
        }
      }
    },
    onCellChanged(data) {
      let afterUpdateData = data.data;
      let bCheck =
        JSON.stringify(this.beforeDataUpdate) ===
        JSON.stringify(afterUpdateData); // check change data

      if (!bCheck) {
        for (let i = 0; i < this.dataList.length; i++) {
          if (data.data.PK === this.dataList[i].PK && data.data.PK > 0) {
            this.dataList[i]._rowstatus = "u";
            break;
          }
        }
      }

      this.beforeDataUpdate = [];
    },
     async saveMaster() {
     },
    handleReturnedCode(data) {
    },
    async onChangeCompany()
    {
      const dso_bizplace_list = { type: 'list', selpro: 'SYS_SEL_BIZ_PLACE_V2', para: [ this.lstCompany, this.user.PK ] }
      this.bizPlaceList = await this._dsoCall(dso_bizplace_list, 'select', false) 
       if(this.bizPlaceList.length > 0)
       {
         this.lstBiz_Place = this.bizPlaceList[0].PK
       }
      

      const dso_status_list = { type: 'list', selpro: 'AC_GET_STATUS_CREATE_EI_NC', para: [ this.lstCompany ] }
      this.statusCreateList = await this._dsoCall(dso_status_list, 'select', false)
      this.lstStatus_Create = "ALL"

      const dso_invoice_type = { type: 'list', selpro: 'AC_GET_COMMONCODE_EI_NO_CACHE', para: [this.lstCompany,'ACEI0090' ] }
      this.invoiceTypeList = await this._dsoCall(dso_invoice_type, 'select', false)

    }
  },
}
</script>
