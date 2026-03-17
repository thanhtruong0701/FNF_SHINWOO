<template>
  <div>
    <GwGridLayout dense align="start" colsPerRow="1" containerHeight="auto" @callBackHeight="parentHeight = $event">
      <BaseSelect colspan="2" outlined :label="$t('factory')" v-model="selectedFactory" :lstData="factoryList" item-text="TEXT" item-value="PK" />
      <GwFlexBox colspan="3">
        <BaseDatePicker outlined start :clearable="false" :label="$t('delivery_from_date')" v-model="deliFromDate" />
        <div class="mx-2"></div>
        <BaseDatePicker outlined default :clearable="false" :label="$t('delivery_to_date')" v-model="deliToDate" />
      </GwFlexBox>
      <GwFlexBox colspan="3">
        <BaseDatePicker outlined null :clearable="false" :label="$t('so_date_from')" v-model="soDateFrom" />
        <div class="mx-2"></div>
        <BaseDatePicker outlined null :clearable="false" :label="$t('so_date_to')" v-model="soDateTo" />
      </GwFlexBox>
      <BaseSelect colspan="2" outlined :label="$t('interface_status')" :lstData="interfaceStatus" item-text="text" item-value="value" v-model="selectedInterFaceStatus" />
      <GwFlexBox colspan="2" justify="end">
    
        <div class="mr-auto"></div>
        <BaseButton btn_type="icon" icon_type="search" :disabled="isProcessing" @onclick="onSearch" />
        <BaseButton btn_type="icon" icon_type="save" :disabled="isProcessing" @onclick="onSave" />
        <BaseButton btn_type="icon" icon_type="delete" :disabled="isProcessing" @onclick="onDelete" />
        <BaseButton btn_type="icon" icon_type="process" :disabled="isProcessing" @onclick="onInterface" />
      </GwFlexBox>

      <BaseInput colspan="2" outlined readonly :label="$t('kib_sold_to')" v-model="kibSoldTo.NAME" @dblClick="$refs.refPartnerDialog.dialogIsShow = true" />
      <BaseInput colspan="2" outlined :label="$t('so_no')" v-model="soNo" />
      <BaseInput colspan="2" outlined :label="$t('do_no')" v-model="doNo" />
      <BaseInput colspan="2" outlined :label="$t('invoice_no')" v-model="invoiceNo" />
      <BaseInput colspan="2" outlined :label="$t('container_no')" v-model="containerNo" />
      <BaseSelect colspan="2" ref="showHeaderRefs" null outlined multiple :label="$t('show_header')" v-model="hiddenHeaderList" :lstData="headerList" item-text="text" item-value="field" />

      <!-- <BaseGridView 
        colspan="12"
        ref="dataGrid" 
        :autocheckbox="false"
        :autoresize="true" 
        :header="headers2" 
        :headertype="1" 
        :height="gridHeight"
        select_mode="Multiple" 
        sel_procedure="LG_SEL_5010120_2_NOCACHE"
        :filter_paras="[soDateFrom, soDateTo, deliFromDate, deliToDate,soNo,doNo,invoiceNo,containerNo,selectedInterFaceStatus]"
      /> -->
      <DataGridView 
        column-resizing-mode="widget" 
        ref="dataGrid" 
        :header="headers2"         
        select_mode="Multiple" 
        :auto_load="false" 
        :max_height="gridHeight" 
        sel_procedure="LG_SEL_5010130_2_NOCACHE" 
        upd_procedure="LG_UPD_5010130_3" 
        :update_paras="['TLG_GD_OUTGO_D_PK'           ,
                        'SHIP_DATE'                   ,
                        'BL_NO'                       ,
                        'VESSEL_UPDATE'               ,
                        'SEND_INF_STATUS'             ,
                     
                        ]" 
        :filter_paras="[soDateFrom, soDateTo, deliFromDate, deliToDate, soNo, doNo, invoiceNo, containerNo, selectedInterFaceStatus,kibSoldTo.PK ]"
        @onRowPrepared="onRowPrepared"
      />        
      <div style="display:none">
               <v-row dense align="center" justify="center">
                <v-col cols="12">
                  <DataGridView 
                      column-resizing-mode="widget" 
                      ref="dataGrid_insert" 
                      :header="headers2"         
                      select_mode="Multiple" 
                      :auto_load="false" 
                      :max_height="gridHeight" 
                      sel_procedure="LG_SEL_5010130_2_NOCACHE" 
                      upd_procedure="LG_UPD_5010130_RESULT" 
                      :update_paras="['TLG_GD_OUTGO_M_PK'           ,
                        'DELI_NO'                     ,
                        'DELI_DATE'                   ,
                        'INF_STATUS'                  ,
                        'INF_SEQ'                     ,
                        'ORDER_DT'                    ,
                        'TCO_BUSPARTNER_PK'                  ,
                        'PARTNER_ID'                ,
                        'PARTNER_NAME'                ,
                        'SO_NO'                       ,
                        'PO_NO'                       ,
                        'SALE_TYPE'                   ,
                        'TLG_IT_ITEMGR_PK'           ,
                        'GRP_CD'                  ,
                        'GRP_NM'                  ,
                        'OUT_ITEM_PK'                 ,
                        'ITEM_CODE'                   ,
                        'ITEM_NAME'                   ,
                        'GRADE'                       ,
                        'ORD_QTY'                   ,
                        'SO_ETD'                      ,
                        'SO_ETA'                      ,
                        'EX_PORT_CODE'                ,
                        'EX_PORT_NM'                  ,
                        'DEST_PORT_CODE'              ,
                        'DEST_PORT_NM'                ,
                        'END_USER_PK'                     ,
                        'END_USER_NAME'                    ,
                        'BOOKING_NO'                  ,
                        'VESSEL_NAME'                 ,
                        'CONT_NO'                     ,
                        'GD_ETD'                      ,
                        'GD_ETA'                      ,
                        'OUT_QTY'                     ,
                        'ROLL_NO'                     ,
                        'AR_DATE'                     ,
                        'AR_VOUCHER_NO'               ,
                        'INVOICE_NO'                  ,
                        'SHIP_DATE'                   ,
                        'BL_NO'                       ,
                        'VESSEL_UPDATE'               ,
                        'UNIT_PRICE'                  ,
                        'ITEM_AMOUNT'                 ,
                        'OUT_UOM'                     ,
                        'VAT_RATE'                    ,
                        'VAT_AMOUNT'                  ,
                        'TOTAL_AMOUNT'                ,
                        'TLG_CO_SALEORDER_D_PK'       ,
                        'TLG_GD_OUTGO_D_PK'           ,
                        'SEND_INF_STATUS1' ,
                        'KII_SOLD_TO_PK',
                        'KII_SOLD_TO_ID',
                        'KII_SOLD_TO_NAME',
                        'SHIP_TO_PK',
                        'SHIP_TO_CODE',
                        'SHIP_TO_NAME',
                        'CONTRACT_NO',
                        
                                      ]" 
                      :filter_paras="[soDateFrom, soDateTo, deliFromDate, deliToDate, soNo, doNo, invoiceNo, containerNo, selectedInterFaceStatus,kibSoldTo.PK ]"
                    />
                </v-col>
              </v-row>
            </div>  
    </GwGridLayout>
    <partner-dialog ref="refPartnerDialog" @callBackData="callBackPartner"></partner-dialog>
    <confirm-dialog
      ref="confirmDialog"
      @onConfirm="onInf"
    ></confirm-dialog>
    <confirm-dialog
      ref="DeleteDialog"
      @onConfirm="onDelete1"
    ></confirm-dialog>
  </div>
</template>

<script>
const filterDeep = require('deepdash/filterDeep');

export default {
  layout: "default",
  middleware: "user",

  components: {
    PartnerDialog: () => import("@/components/dialog/PartnerDialog"),
    ConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    DeleteDialog: () => import("@/components/dialog/DeleteDialog"),
  },

  data:() => ({
    parentHeight: 0,
    selectedFactory: "",
    factoryList: [],
    deliFromDate: "",
    deliToDate: "",
    soDateFrom: "",
    soDateTo: "",
    // interfaceStatus: [],
    selectedInterFaceStatus: "",
    kibSoldTo: {
      PK: "605",
      NAME: "KOLON INDUSTRIES, INC"
    },
    soNo: "",
    doNo: "",
    invoiceNo: "",
    containerNo: "",
    headers: [],
    headers2: [],
    hiddenHeaderList: [],
    selectAllYn: "N",
    l_cnt_deli_no:"",
    LST_GDD_PK: "",
    bgColor1: "#9FC5E8",
    bgColor2: "#FCE5CD" ,
    l_return_status: "TEST",
    l_SEND_status: "C",
    l_send_duplication_gd: "",
    l_old_gd_dup: "",
  }),

  async created() {
    this.factoryList = await this._getAllFactory();
    this.initHeaders()
  },

  mounted() {
    this.$refs.showHeaderRefs.isError = false;    
  },

  computed: {
    gridHeight() {
      return this._calculateHeight(this.parentHeight, 80)
    },
    headerList() {
      // return this.headers.map(item => ({ field: item.dataField, text: item.caption }))
      var arr = [];
      this.headers.forEach(item => {
        item.columns.forEach(item2 => {
          arr.push({ field: item2.dataField, text: item2.caption })
        })
      })
      return arr;
    },
    interfaceStatus() {
      return [
        { value: "ALL", text: this.$t('all') },
        { value: "SUCCESS", text: this.$t('success') },
        { value: "FAIL", text: this.$t('fail') },
        { value: "NOT INTERFACE", text: this.$t('not_interface') }
      ]
    }
  },

  watch: {
    hiddenHeaderList(val) {
      // console.log("hiddenHeaderList:", val);
      if(val.length) {
        let newHeaders = filterDeep(
          this.headers, 
          (value) => { 
            if(value.dataField) {
              return val.includes(value.dataField)
            }
          }, 
          { childrenPath: 'columns' }
        );
        console.log("newHeaders:", newHeaders)
        if(newHeaders && newHeaders.length) {
          this.headers2 = [...newHeaders];
        } else {
          this.headers2 = [...this.headers]
        }        
      } else {
        this.headers2 = [...this.headers]
      }
    },
    selectAllYn(val) {
      if(val === "Y") {
        this.$refs.dataGrid.selectAll();
      } else {
        this.$refs.dataGrid.deselectAll();
      }
    }
  },

  methods: {
    callBackPartner(obj) {
      console.log("callBackParter:", obj);
      this.kibSoldTo.PK = obj.PK;
      this.kibSoldTo.NAME = obj.PARTNER_NAME;
    },

    initHeaders() {
      /* this.headers = [
        { dataField: 'CHK',caption: this.$t('CHK'), allowEditing: true, dataType:'checkbox', width: 50, group1: this.$t("if") },
        { field: "STATUS", title: this.$t("status"), allowEditing: false, group1: this.$t("if") },
        { field: "SEQ", title: this.$t("seq"), allowEditing: false, group1: this.$t("if") },

        { field: "ORDER_DT", title: this.$t("so_date"), allowEditing: false, group1: this.$t("sales_order") },
        { field: "PARTNER_NAME", title: this.$t("deli_to"), allowEditing: false, group1: this.$t("sales_order") },
        { field: "SO_NO", title: this.$t("so_no"), allowEditing: false, group1: this.$t("sales_order") },
        { field: "PO_NO", title: this.$t("po_no"), allowEditing: false, group1: this.$t("sales_order") },
        { field: "SALES_TYPE", title: this.$t("sale_type"), allowEditing: false, group1: this.$t("sales_order") },
        { field: "GRP_NM", title: this.$t("item_group"), allowEditing: false, group1: this.$t("sales_order") },
        { field: "ITEM_NAME", title: this.$t("item_name"), allowEditing: false, group1: this.$t("sales_order") },
        { field: "GRADE", title: this.$t("grade"), allowEditing: false, group1: this.$t("sales_order") },
        { field: "ORD_QTY", title: this.$t("qty"), allowEditing: false, group1: this.$t("sales_order") },
        { field: "SO_ETD", title: this.$t("etd"), allowEditing: false, group1: this.$t("sales_order") },
        { field: "SO_ETA", title: this.$t("eta"), allowEditing: false, group1: this.$t("sales_order") },
        { field: "EX_PORT_NM", title: this.$t("ex_port"), allowEditing: false, group1: this.$t("sales_order") },
        { field: "DEST_PORT_NM", title: this.$t("des_port"), allowEditing: false, group1: this.$t("sales_order") },    
        { field: "DELI_DATE", title: this.$t("do_date"), allowEditing: false, group1: this.$t("delivery") },
        { field: "DELI_NO", title: this.$t("do_no"), allowEditing: false, group1: this.$t("delivery") },
        { field: "DELI_TO2", title: this.$t("deli_to"), allowEditing: false, group1: this.$t("delivery") },
        { field: "END_USER", title: this.$t("end_user"), allowEditing: false, group1: this.$t("delivery") },
        { field: "BOOKING_NO", title: this.$t("booking_no"), allowEditing: false, group1: this.$t("delivery") },
        { field: "VESSEL_NAME", title: this.$t("vessel_no"), allowEditing: false, group1: this.$t("delivery") },
        { field: "CONT_NO", title: this.$t("container_no"), allowEditing: false, group1: this.$t("delivery") },
        { field: "GD_ETD", title: this.$t("etd"), allowEditing: false, group1: this.$t("delivery") },
        { field: "GD_ETA", title: this.$t("eta"), allowEditing: false, group1: this.$t("delivery") },
        { field: "ITEM", title: this.$t("item"), allowEditing: false, group1: this.$t("delivery") },
        { field: "OUT_QTY", title: this.$t("qty"), allowEditing: false, group1: this.$t("delivery") },
        { field: "ROLL_NO", title: this.$t("roll_no"), allowEditing: false, group1: this.$t("delivery") },
    

        { field: "AR_DATE", title: this.$t("trans_date"), allowEditing: false, group1: this.$t("ar_foreign") },
        { field: "VOUCHERNO", title: this.$t("voucher_no"), allowEditing: false, group1: this.$t("ar_foreign") },
        { field: "INVOICE_NO", title: this.$t("invoice"), allowEditing: false, group1: this.$t("ar_foreign") },

        { field: "SHIP_DATE", title: this.$t("shipping_date"), allowEditing: true, group1: this.$t("edit_data") },
        { field: "BL_NO", title: this.$t("bl_no"), allowEditing: true, group1: this.$t("edit_data") },
        { field: "VESSEL_UPDATE", title: this.$t("vessel_no"), allowEditing: true, group1: this.$t("edit_data") }        
       
      ]; */
      this.headers = [
        { 
          dataField: "", 
          caption: this.$t("if"),
          columns: [
            { dataField: "RETURN_INF_STATUS", caption: this.$t("return_status"), allowEditing: false, group: "if", visible: true },
            { dataField: "SEND_INF_STATUS", caption: this.$t("send_status"), allowEditing: false, group: "if", visible: true },
            { dataField: "INF_SEQ", caption: this.$t("seq"), allowEditing: false, group: "if", visible: true },
            { dataField: "SENT_DATA_YN", caption: this.$t("send_data_yn"), allowEditing: false, group: "if", visible: true },
            
          ]
        },
        {
          caption: this.$t("sales_order"),
          columns: [
            { dataField: "ORDER_DT", caption: this.$t("so_date"), allowEditing: false,  group: "sales_order", visible: true, cssClass: "salesOrderClass" },
            { dataField: "PARTNER_NAME", caption: this.$t("kib_sold_to"), allowEditing: false,  group: "sales_order", visible: true, cssClass: "salesOrderClass" },
            { dataField: "SO_NO", caption: this.$t("so_no"), allowEditing: false,  group: "sales_order", visible: true, cssClass: "salesOrderClass", fixed:true },
            { dataField: "PO_NO", caption: this.$t("po_no"), allowEditing: false, group: "sales_order", visible: true, cssClass: "salesOrderClass" },
            { dataField: "GRP_NM", caption: this.$t("item_group"), allowEditing: false,  group: "sales_order", visible: true, cssClass: "salesOrderClass" },
            { dataField: "ITEM_NAME", caption: this.$t("item_name"), allowEditing: false,  group: "sales_order", visible: true, cssClass: "salesOrderClass" },
            { dataField: "GRADE", caption: this.$t("grade"), allowEditing: false, group: "sales_order", visible: true, cssClass: "salesOrderClass" },
            { dataField: "ORD_QTY", caption: this.$t("qty"),  formatFloat: '2', allowEditing: false,  group: "sales_order", visible: true, cssClass: "salesOrderClass" },
            { dataField: "SO_ETD", caption: this.$t("etd"), allowEditing: false, group: "sales_order", visible: true, cssClass: "salesOrderClass" },
            { dataField: "SO_ETA", caption: this.$t("eta"), allowEditing: false,  group: "sales_order", visible: true, cssClass: "salesOrderClass" },
            { dataField: "EX_PORT_NM", caption: this.$t("ex_port"), allowEditing: false,  group: "sales_order", visible: true, cssClass: "salesOrderClass" },
            { dataField: "DEST_PORT_NM", caption: this.$t("des_port"), allowEditing: false,  group: "sales_order", visible: true, cssClass: "salesOrderClass" },
            { dataField: "PRICE_TYPE", caption: this.$t("price_type"), allowEditing: false,  group: "sales_order", visible: true, cssClass: "salesOrderClass" },
            { dataField: "PAY_TERM", caption: this.$t("payment_term"), allowEditing: false,  group: "sales_order", visible: true, cssClass: "salesOrderClass" },
          
          ]
        },
        
        {
          caption: this.$t("delivery"),
          columns: [
            { dataField: "DELI_DATE", caption: this.$t("do_date"), allowEditing: false,  group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "DELI_NO", caption: this.$t("delivery_no"), allowEditing: false,  group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "KII_SOLD_TO_NAME", caption: this.$t("kii_sold_to"), allowEditing: false,  group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "SHIP_TO_NAME", caption: this.$t("ship_to"), allowEditing: false, group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "BOOKING_NO", caption: this.$t("booking_no"), allowEditing: false, group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "VESSEL_NAME", caption: this.$t("vessel_no"), allowEditing: false,  group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "CONT_TYPE", caption: this.$t("container_type"), allowEditing: false,  group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "CONT_NO", caption: this.$t("container_no"), allowEditing: false,  group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "GD_ETD", caption: this.$t("etd"), allowEditing: false, group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "GD_ETA", caption: this.$t("eta"), allowEditing: false, group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "OUT_QTY", caption: this.$t("qty"),  formatFloat: '2' , allowEditing: false, group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "ROLL_NO", caption: this.$t("roll_no"), allowEditing: false, group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "SEAL_NO", caption: this.$t("seal_no"), allowEditing: false, group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "UNIT_PRICE", caption: this.$t("unit_price"),  formatFloat: '3', allowEditing: false, group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "TR_CCY", caption: this.$t("tr_ccy"), allowEditing: false, group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "EX_RATE", caption: this.$t("ex_rate") ,  formatFloat: '0', allowEditing: false, group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "BL_NO_MASTER", caption: this.$t("bl_no") ,  allowEditing: false, group: "delivery", visible: true, cssClass: "deliveryClass" },
            { dataField: "CONTRACT_NO", caption: this.$t("contract_no") ,  allowEditing: false, group: "delivery", visible: true, cssClass: "deliveryClass" },
            
          ]
        },

        {
          caption: this.$t("ar_foreign"),
          columns: [
            { dataField: "AR_DATE", caption: this.$t("trans_date"), allowEditing: false,  group: "ar_foreign", visible: true, cssClass: "arForeignClass" },
            { dataField: "AR_VOUCHER_NO", caption: this.$t("voucher_no"), allowEditing: false, group: "ar_foreign", visible: true, cssClass: "arForeignClass" },
            { dataField: "INVOICE_NO", caption: this.$t("invoice"), allowEditing: false, group: "ar_foreign", visible: true, cssClass: "arForeignClass" },
          ]
        },

        {
          caption: this.$t("edit_data"),
          columns: [
            { dataField: "SHIP_DATE", caption: this.$t("shipping_date"), allowEditing: true  ,dataType:'date', group: "edit_data", visible: true, cssClass: "editDataClass" },
            { dataField: "BL_NO", caption: this.$t("bl_no"), allowEditing: true, group: "edit_data", visible: true, cssClass: "editDataClass" },
            { dataField: "VESSEL_UPDATE", caption: this.$t("vessel_no"), allowEditing: true, group: "edit_data", visible: true, cssClass: "editDataClass" },
            
          ]
        }        
      ]
      this.headers2 = [...this.headers];
      // console.log(this.headerList)
    },

    onSearch() {
      this.$refs.dataGrid.loadData();
       this.$refs.dataGrid_insert.Clear();
       this.l_SEND_status = "C";
    },

    /* onCellPrepared({ column, rowType, cellElement }) {
      console.log("onCellPrepared!")
      if(rowType === "data") {
        switch (column.group) {
          case "sales_order":
            cellElement.style.backgroundColor = "#9FC5E8";
            break;
          case "delivery":
            cellElement.style.backgroundColor = "#FCE5CD";
          case "ar_foreign":
            break;
          case "edit_data":
            break;
          case "if":
            break;
          default:
            break;
        }
      }
    }, */
   //////////////////////////////////////////////////////////////////////
    onSave() {
      this.$refs.dataGrid.setCellSelected("SEND_INF_STATUS","U");
      this.$refs.dataGrid.saveData();
    },
   //////////////////////////////////////////////////////////////////
    onDelete() {
      this.$refs.DeleteDialog.showConfirm(
            this.$t("do_you_want_to_change_status_as_D_delete"),
            "warning"
          );
     
    },
    /////////////////////////////////////////////////////////////////
    onDelete1() 
    {
        this.l_SEND_status = "D";
        var ds =  this.$refs.dataGrid.getSelectRowsData();
        for(var i = 0; i < ds.length; i++){
          this.$refs.dataGrid.setCellSelected("SEND_INF_STATUS",  this.l_SEND_status);
          this.$refs.dataGrid.setCellSelected("SEND_INF_STATUS1",  this.l_SEND_status);

        }
        this.$refs.dataGrid.saveData();
    },       
    /***********************************************************************/
     clone(obj) 
     {
          if (null == obj || "object" != typeof obj) return obj;
          var copy = obj.constructor();
          for (var attr in obj) {
              if (obj.hasOwnProperty(attr)) copy[attr] = obj[attr];
          }
          return copy;
     },
     //---------------------------------------------------------
      safeXMLValue(value) {
          let s = value.toString();
          //s = s.replace(/&/g, ' ');
          /*	s = s.replace('/\&/g', '&amp;');
                s = s.replace('/\"/g', '&quot;');
                s = s.replace('/</g', '&lt;');
                s = s.replace('/>/g', '&gt;');
                */
          return s;
      },
       //---------------------------------------------------------
      initobjInvoice_M() {
        this.objInvoice_M = {
          Inv:
            {
              Invoice:
              {
                INVNO: "",
                CONT_NO: "",
                INTERFACE_STATUS: "",
                KII_SOLD_TO_PK: "",
                KII_SOLD_TO_ID: "",
                KII_SOLD_TO_NAME: "",
                END_USER_PK: "",
                END_USER_CODE: "",
                END_USER_NAME: "",
                PRICE_TYPE: "",
                PAY_TERM: "",
                B_L_NO: "",
                CONT_TYPE: "",
                ON_BOARD_DATE: "",
                CONTRACT_NO: "",
                SEAL_NO: "",
                ETD: "",
                ETA: "",
                EX_PORT_CODE: "",
                EX_PORT_NAME: "",
                DEST_PORT_CODE: "",
                DEST_PORT_NAME: "",
                INPUT_DATE_G_D_ENTRY: "",
                VESSEL_NO: ""
              }     
            } 
          };
        },
       //---------------------------------------------------------
        initobjInvoice_D() {
          this.objInvoice_D = {
            ITEM:
            { 
              INVNO: "",
              CONT_NO: "",
              ITEM_PK: "",
              ITEM_CODE: "",
              ROLL_NO: "",
              OUT_UOM: "",
              OUT_QTY: "",
              UNIT_PRICE:"",
              TR_CCY: "",
              EX_RATE: "" ,
              SLIP_NO_SO: "",
              SLIP_NO_GD: ""		
              
            }
          };
        },
       //----------------------------------------------------------
            objectToXml(obj) {
                let xml = "";
                for (let prop in obj) {
                    if (!obj.hasOwnProperty(prop)) {
                        continue;
                    }
                    if (obj[prop] == undefined) continue;
                    xml += "<" + prop + ">";
          
                    if (typeof obj[prop] == "object")
                        xml += this.objectToXml(new Object(obj[prop]));
                    else xml += obj[prop];
                    xml += "</" + prop + ">";
                }

                return xml;
           },
       //------------------------------------------------------------
           handleReturnedCode(data) {},
       //------------------------------------------------------------
          convertHtmlCode(sText) {
              if (sText != null || sText == "") {
                  return this.replaceAllExt(this.replaceAllExt(sText, "&", "&#38;"), '"', "&#34;");
              } else {
                  return "";
              }
          },
       //--------------------------------------------------------------
          replaceAllExt(strOgr, search, replacement) {
              var target = strOgr.toString();
              return target.replace(new RegExp(search, "g"), replacement);
          },
       /************************************************************** */
      onInterface()
      {
        this.$refs.confirmDialog.showConfirm(
            this.$t("do_you_want_interface"),
            "warning"
          );
      },
      ///////////////////////////////////////////////////////////////////
       async onInf() 
          {
              this.$refs.dataGrid_insert.Clear();
              let xmlStr = "";
              let xmlPro = "";
              let arg_XmlStr = "";
              var l_old_deli_no ="";
              var l_old_deli_no_dup ="";
              var l_cur_deli_no="";
              let l_count =1;
              let l_count_dup = 1;
              this.l_cnt_deli_no  = 1;
              let tp ="";
            var soapRequest = '<soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:inf="http://grpeccotc.esp.com/infkib"> ' +
              '<soapenv:Header/> ' +
              '<soapenv:Body> ' +
              '  <inf:MT_GRPOTC0320_Con> ' +
              '	<Header> ' +
              '     <zInterfaceId/> ' +
                      '     <zConSysId/>' +
              '     <zProSysId/>' +
              '     <zUserId/> ' +
                      '     <zPiUser/> ' +
                      '     <zTimeId/> ' +
                      '       </Header> ' +
                      '        <Body> ' ;
  
            this.initobjInvoice_M();     
  
            this.initobjInvoice_D();
            /*************************************************** */
            try {
            
              this.LST_GDD_PK = "";
              this.l_send_duplication_gd="";
              var ds =  this.$refs.dataGrid.getSelectRowsData();
               await this.$nextTick();
              for(var i = 0; i < ds.length; i++){
                  this.LST_GDD_PK += ds[i].TLG_GD_OUTGO_D_PK + (i<(ds.length-1) ? "," : "");
                  if ( ds[i].SENT_DATA_YN  != "SENT")
                  {
                    let insertRow = {};
                    insertRow.TLG_GD_OUTGO_M_PK =ds[i].TLG_GD_OUTGO_M_PK    ;       
                    insertRow.DELI_NO      =ds[i].DELI_NO;               
                    insertRow.DELI_DATE    =ds[i].DELI_DATE;               
                    insertRow.INF_STATUS   =ds[i].INF_STATUS;               
                    insertRow.INF_SEQ  	  =ds[i].INF_SEQ ;
                    insertRow.ORDER_DT 	            =ds[i].ORDER_DT ;
                    insertRow.TCO_BUSPARTNER_PK 	=ds[i].TCO_BUSPARTNER_PK;
                    insertRow.PARTNER_ID 	=ds[i].PARTNER_ID;
                    insertRow.PARTNER_NAME	=ds[i].PARTNER_NAME ;
                    insertRow.SO_NO 	=ds[i].SO_NO;
                    insertRow.PO_NO =ds[i].PO_NO ;
                    insertRow.SALE_TYPE  	=ds[i].SALE_TYPE;
                    insertRow.TLG_IT_ITEMGR_PK 	=ds[i].TLG_IT_ITEMGR_PK;
                    insertRow.GRP_CD 	=ds[i].GRP_CD ;
                    insertRow.GRP_NM 	=ds[i].GRP_NM ;
                    insertRow.OUT_ITEM_PK 	=ds[i].OUT_ITEM_PK ;
                    insertRow.ITEM_CODE 	=ds[i].ITEM_CODE ;
                    insertRow.ITEM_NAME 	=ds[i].ITEM_NAME ;
                    insertRow.GRADE  	=ds[i].GRADE ;
                    insertRow.ORD_QTY  	=ds[i].ORD_QTY ;
                    insertRow.SO_ETD 	=ds[i].SO_ETD ;
                    insertRow.SO_ETA =ds[i].SO_ETA ;
                    insertRow.EX_PORT_CODE	=ds[i].EX_PORT_CODE ;
                    insertRow.EX_PORT_NM 	=ds[i].EX_PORT_NM ;
                    insertRow.DEST_PORT_CODE 	=ds[i].DEST_PORT_CODE;
                    insertRow.DEST_PORT_NM 	=ds[i].DEST_PORT_NM ;
                    insertRow.END_USER_PK =ds[i].END_USER_PK ;
                    insertRow.END_USER_NAME 	=ds[i].SHIP_TO_NAME ;
                    insertRow.BOOKING_NO =ds[i].BOOKING_NO ;
                    insertRow.VESSEL_NAME =ds[i].VESSEL_NAME ;
                    insertRow.CONT_NO 	=ds[i].CONT_NO ;
                    insertRow.GD_ETD 	=ds[i].GD_ETD;
                    insertRow.GD_ETA 	=ds[i].GD_ETA ;
                    insertRow.OUT_QTY  	=ds[i].OUT_QTY ;
                    insertRow.ROLL_NO 	=ds[i].ROLL_NO ;
                    insertRow.AR_DATE 	=ds[i].AR_DATE ;
                    insertRow.AR_VOUCHER_NO 	=ds[i].AR_VOUCHER_NO ;
                    insertRow.INVOICE_NO 	=ds[i].INVOICE_NO ;
                    insertRow.SHIP_DATE	=ds[i].SHIP_DATE ;
                    insertRow.BL_NO 	=ds[i].BL_NO ;
                    insertRow.VESSEL_UPDATE	=ds[i].VESSEL_UPDATE ;
                    insertRow.UNIT_PRICE	=ds[i].UNIT_PRICE ;
                    insertRow.ITEM_AMOUNT  	=ds[i].ITEM_AMOUNT ;
                    insertRow.OUT_UOM 	=ds[i].OUT_UOM ;
                    insertRow.VAT_RATE 	=ds[i].VAT_RATE ;
                    insertRow.VAT_AMOUNT 	=ds[i].VAT_AMOUNT ;
                    insertRow.TOTAL_AMOUNT	=ds[i].TOTAL_AMOUNT ;
                    insertRow.TLG_CO_SALEORDER_D_PK =ds[i].TLG_CO_SALEORDER_D_PK ;
                    insertRow.TLG_GD_OUTGO_D_PK 	=ds[i].TLG_GD_OUTGO_D_PK ;
                    insertRow.SEND_INF_STATUS1 	=ds[i].SEND_INF_STATUS1 ;
                    insertRow.KII_SOLD_TO_PK 	=ds[i].KII_SOLD_TO_PK ;
                    insertRow.KII_SOLD_TO_ID 	=ds[i].KII_SOLD_TO_ID ;
                    insertRow.KII_SOLD_TO_NAME 	=ds[i].KII_SOLD_TO_NAME ;
                    insertRow.SHIP_TO_PK 	=ds[i].SHIP_TO_PK ;
                    insertRow.SHIP_TO_CODE 	=ds[i].SHIP_TO_CODE ;
                    insertRow.SHIP_TO_NAME 	=ds[i].SHIP_TO_NAME ;
                    insertRow.CONTRACT_NO 	=ds[i].CONTRACT_NO ;
                    this.$refs.dataGrid_insert.addRowStruct(insertRow);


                    this.objInvoice_M.Inv.Invoice.INVNO =  this.convertHtmlCode( ds[i].INVOICE_NO); //txtCInvNo.text ;	
                    this.objInvoice_M.Inv.Invoice.CONT_NO = this.convertHtmlCode( ds[i].CONT_NO) ;		
                    this.objInvoice_M.Inv.Invoice.INTERFACE_STATUS =  this.convertHtmlCode( ds[i].SEND_INF_STATUS1) ;	
                    
                    this.objInvoice_M.Inv.Invoice.KII_SOLD_TO_PK =  this.convertHtmlCode( ds[i].KII_SOLD_TO_PK) ;//	txtCustomerPK.text;
                    this.objInvoice_M.Inv.Invoice.KII_SOLD_TO_ID = this.convertHtmlCode( ds[i].KII_SOLD_TO_ID) ;// 	txtCustomer_ID.text;
                    this.objInvoice_M.Inv.Invoice.KII_SOLD_TO_NAME = this.convertHtmlCode(ds[i].KII_SOLD_TO_NAME); // 	txtCustomerName.text;
                    this.objInvoice_M.Inv.Invoice.END_USER_PK = this.convertHtmlCode(ds[i].SHIP_TO_PK); //"605";//	txtEndUserPK.text;
                    this.objInvoice_M.Inv.Invoice.END_USER_CODE =  this.convertHtmlCode(ds[i].END_USER_CODE); //txtEndUser_ID.text;
                    this.objInvoice_M.Inv.Invoice.END_USER_NAME = this.convertHtmlCode(ds[i].SHIP_TO_NAME);  // "KOLON INDUSTRIES, INC";//txtEndUserName.text;
                    this.objInvoice_M.Inv.Invoice.PRICE_TYPE = this.convertHtmlCode(ds[i].PRICE_TYPE);
                    this.objInvoice_M.Inv.Invoice.PAY_TERM =  this.convertHtmlCode(ds[i].PAY_TERM); //"PAY 30 DAYS AFTER RECEIVE";
                    this.objInvoice_M.Inv.Invoice.B_L_NO =  this.convertHtmlCode(ds[i].BL_NO); 
                    this.objInvoice_M.Inv.Invoice.CONT_TYPE = this.convertHtmlCode(ds[i].CONT_TYPE); 
                    this.objInvoice_M.Inv.Invoice.ON_BOARD_DATE = this.convertHtmlCode(ds[i].SHIP_DATE); 
                    this.objInvoice_M.Inv.Invoice.CONTRACT_NO = this.convertHtmlCode(ds[i].CONTRACT_NO); 
                    this.objInvoice_M.Inv.Invoice.SEAL_NO = this.convertHtmlCode(ds[i].SEAL_NO); 
                    this.objInvoice_M.Inv.Invoice.ETD = this.convertHtmlCode(ds[i].GD_ETD); 
                    this.objInvoice_M.Inv.Invoice.ETA = this.convertHtmlCode(ds[i].GD_ETA); 
                    this.objInvoice_M.Inv.Invoice.EX_PORT_CODE =this.convertHtmlCode(ds[i].EX_PORT_CODE); 
                    this.objInvoice_M.Inv.Invoice.EX_PORT_NAME = this.convertHtmlCode(ds[i].EX_PORT_NM); 
                    this.objInvoice_M.Inv.Invoice.DEST_PORT_CODE = this.convertHtmlCode(ds[i].DEST_PORT_CODE);  
                    this.objInvoice_M.Inv.Invoice.DEST_PORT_NAME = this.convertHtmlCode(ds[i].DEST_PORT_NM);
                    this.objInvoice_M.Inv.Invoice.INPUT_DATE_G_D_ENTRY = this.convertHtmlCode(ds[i].DELI_DATE);
                    this.objInvoice_M.Inv.Invoice.VESSEL_NO = this.convertHtmlCode(ds[i].VESSEL_UPDATE);
  
                    this.objInvoice_D.ITEM.INVNO        =  this.convertHtmlCode(ds[i].INVOICE_NO);
                    this.objInvoice_D.ITEM.CONT_NO      =  this.convertHtmlCode(ds[i].CONT_NO) ;	
                    this.objInvoice_D.ITEM.ITEM_PK      =  this.convertHtmlCode(ds[i].TCO_ITEM_PK);
                    this.objInvoice_D.ITEM.ITEM_CODE    =  this.convertHtmlCode(ds[i].ITEM_CODE);
                    this.objInvoice_D.ITEM.ROLL_NO      =  this.convertHtmlCode(ds[i].ROLL_NO);
                    this.objInvoice_D.ITEM.OUT_UOM      =  this.convertHtmlCode(ds[i].OUT_UOM);
                    this.objInvoice_D.ITEM.OUT_QTY      =  this.convertHtmlCode(ds[i].OUT_QTY);
                    this.objInvoice_D.ITEM.UNIT_PRICE   =  this.convertHtmlCode(ds[i].UNIT_PRICE);
                    this.objInvoice_D.ITEM.TR_CCY       =  this.convertHtmlCode(ds[i].TR_CCY);
                    this.objInvoice_D.ITEM.EX_RATE      =  this.convertHtmlCode(ds[i].EX_RATE);
                    this.objInvoice_D.ITEM.SLIP_NO_SO   =  this.convertHtmlCode(ds[i].SLIP_NO_SO);
                    this.objInvoice_D.ITEM.SLIP_NO_GD   =  this.convertHtmlCode(ds[i].SLIP_NO_GD);
  
                    if (l_count == 1)
                    {
                        l_old_deli_no= ds[i].SLIP_NO_GD;
                        tp = this.objectToXml(this.objInvoice_M);
                        tp = this.safeXMLValue(tp);
                        tp=tp.replace("</Inv>","");
                        tp=tp.replace("<Inv>","");
                        tp=tp.replace("<Invoice>","<HEADER>");
                        tp=tp.replace("</Invoice>","");
                        xmlStr=xmlStr + tp;
                        xmlStr = xmlStr + "</HEADER>"; 
                    }  
                    l_count = l_count + 1 ;
  
                    if (l_old_deli_no !=ds[i].SLIP_NO_GD )
                    {
                           this.l_cnt_deli_no  = this.l_cnt_deli_no + 1 ;
                          
                           xmlPro = this.safeXMLValue(xmlPro);   
                           xmlStr = xmlStr + xmlPro;
                           
  
                            xmlPro="";
                            tp ="";
                            tp = this.objectToXml(this.objInvoice_M);
                            tp = this.safeXMLValue(tp);
                            tp=tp.replace("</Inv>","");
                            tp=tp.replace("<Inv>","");
                            tp=tp.replace("<Invoice>","<HEADER>");
                            tp=tp.replace("</Invoice>","</HEADER>");
                            //xmlStr = xmlStr + tp;
                           // tp = tp + "</HEADER>"; 
                            xmlPro = xmlPro + tp ;

                            xmlPro = xmlPro + this.objectToXml(this.objInvoice_D);
                            xmlPro = this.safeXMLValue(xmlPro);   
                         
                            l_old_deli_no= ds[i].SLIP_NO_GD;
                          
                     }else{
                            xmlPro = xmlPro + this.objectToXml(this.objInvoice_D);
                    }
                  }else{
                        if(l_count_dup==1)
                        {
                          l_old_deli_no_dup = ds[i].SLIP_NO_GD;
                          this.l_send_duplication_gd = l_old_deli_no_dup ;
                        }
                   
                        if (l_old_deli_no_dup !=ds[i].SLIP_NO_GD )
                        {
                          l_old_deli_no_dup = ds[i].SLIP_NO_GD;
                          this.l_send_duplication_gd = this.l_send_duplication_gd + ',' + l_old_deli_no_dup;

                        }
                  }  
              }
              console.log('l_send_duplication_gd=' + this.l_send_duplication_gd);
              xmlStr = xmlStr + xmlPro;
             
              xmlStr=  soapRequest + xmlStr ;
              xmlStr = xmlStr + "</Body>"; 
              xmlStr = xmlStr + '</inf:MT_GRPOTC0320_Con>' +
              '</soapenv:Body>' +
            '</soapenv:Envelope>';
              console.log(xmlStr);
              console.log('l_cnt_deli_no=' + this.l_cnt_deli_no);
              arg_XmlStr =  xmlStr ;
            
             const res = await this.$axios.$post("wsdl/sap", { xml_str:arg_XmlStr,url:'http://grpeai.kolon.com:50000/XISOAPAdapter/MessageServlet?senderParty=&senderService=INF_KIB_PRD&receiverParty=&receiverService=&interface=SI_GRPOTC0320_SO&interfaceNamespace=http://grpeccotc.esp.com/infkib' });
             if(res.success){
                if( this.l_send_duplication_gd.length > 3)
                {
                    this.showNotification('success', 'Interfce ok , Duplication No: ' + this.l_send_duplication_gd,res.status);
                }else{
                  this.showNotification('success', 'Interfce ok' );
                }
                this.l_return_status = "success";
                await  this.UpdateInfStatus();
              }else{
                
                this.l_return_status = "fail"; 
                await this.UpdateInfStatus();
               // this.showNotification('danger', 'Interfce error, Duplication No: ' + this.l_send_duplication_gd, res.status);
                console.log('l_send_duplication_gd.length=' + this.l_send_duplication_gd.length);
                if( this.l_send_duplication_gd.length > 3)
                {
                    this.showNotification('danger', 'Interfce error , Duplication No: ' + this.l_send_duplication_gd, res.status);
                }else{
                  this.showNotification('danger', 'Interfce error', res.status);
                }
              }     
           //  this.UpdateInfStatus();     
           
            } catch (error) {
              console.log("Interface detail exception:", error.message)
            }
      
  
            /*************************************************** */
  
  
        },
      //--------------------------------------------
      async UpdateInfStatus() {
      
        this.$refs.dataGrid_insert.setValueColumn("INF_STATUS", this.l_return_status,true);
        //this.$refs.dataGrid_insert.setValueColumn("SEND_INF_STATUS1", this.l_SEND_status,true);
        this.$refs.dataGrid_insert.setValueColumn("_rowstatus", "i",true);
        this.$refs.dataGrid_insert.saveData();

       // this.onSearch();

      },
      //----------------------------------------------
      onRowPrepared(e) 
      {      
          if(e.rowType === "data") 
          {
            if(e.data.INF_SEQ > 1 ) 
            {
                if (e.data.ORD_QTY != e.data.B_ORD_QTY || e.data.SO_ETD != e.data.B_SO_ETD || e.data.SO_ETA != e.data.B_SO_ETA 
				|| e.data.EX_PORT_CODE != e.data.B_EX_PORT_CODE
                || e.data.DEST_PORT_CODE != e.data.B_DEST_PORT_CODE   || e.data.KII_SOLD_TO_ID != e.data.B_KII_SOLD_TO_ID  
                || e.data.SHIP_TO_NAME != e.data.B_SHIP_TO_NAME
                || e.data.BOOKING_NO != e.data.B_BOOKING_NO   || e.data.VESSEL_NAME != e.data.B_VESSEL_NAME   || e.data.CONT_NO != e.data.B_CONT_NO 
                || e.data.GD_ETD != e.data.B_GD_ETD   || e.data.GD_ETA != e.data.B_GD_ETA || e.data.OUT_QTY != e.data.B_OUT_QTY
                || e.data.ROLL_NO != e.data.B_ROLL_NO || e.data.AR_DATE != e.data.B_AR_DATE || e.data.AR_VOUCHER_NO != e.data.B_AR_VOUCHER_NO
                || e.data.INVOICE_NO != e.data.B_INVOICE_NO || e.data.SHIP_DATE != e.data.B_SHIP_DATE || e.data.BL_NO != e.data.B_BL_NO
                || e.data.VESSEL_UPDATE != e.data.B_VESSEL_UPDATE || e.data.UNIT_PRICE != e.data.B_UNIT_PRICE
                || e.data.OUT_UOM != e.data.B_OUT_UOM || e.data.VAT_RATE != e.data.B_VAT_RATE )
                {           
                  e.rowElement.style.background = "YELLOW";
                  

                }
            }
                
          }
      },

    /***********************************************************/

  }
}
</script>

<style lang="css">
.dx-data-row .salesOrderClass {
  background-color: #9FC5E8 !important;
}

.dx-data-row .deliveryClass {
  background-color: #FCE5CD !important;
}

.dx-data-row .arForeignClass {

}

.dx-data-row .editDataClass {

}
</style>