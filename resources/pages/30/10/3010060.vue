<template>
<v-container fluid v-resize="onResize">
  <v-row class="pt-1" dense>
      <v-col :md="cols_left" class="clsLeft">
          <v-row class="pt-1" dense>
            <v-col md="6">
              <BaseDatePicker start v-model="F_FROM_DT" :label="$t('from_date')"></BaseDatePicker>
            </v-col>
            <v-col md="6">
              <BaseDatePicker today v-model="F_TO_DT" :label="$t('to_date')"></BaseDatePicker>
            </v-col>
            
          </v-row>
          
          
          <v-row class="pt-1" dense>
            <v-col md="12">
              <BaseInput :label="$t('po_no')" v-model="F_PO_NO" />
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
             <v-col md="9">
              <BaseSelect :label="$t('status')" v-model="FSTATUS" :lstData="lstStatus" item-text="CODE_NM" item-value="CODE" :text_all="$t('all')" />
            </v-col>
            <v-col md="3">
              <div class="d-flex justify-center">
                <BaseButton btn_type="icon" icon_type="search" :btn_text="$t('search')" @onclick="$refs.grdMaster.loadData()" />
              </div>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col cols="12">
              <DataGridView
               
                ref="grdMaster"
                sel_procedure="LG_SEL_PU3010060_1"
                :auto_load="false"
                :per_height="93"
                :filter_paras="[
                  F_FROM_DT,
                  F_TO_DT,
                  F_PO_NO,
                  FSTATUS
                ]"
               
                @cellClick="OncellClickGridLeft"
               
                :header="[
                  {
                    dataField: 'PO_DATE',
                    caption: this.$t('slip_date'),
                    allowEditing: false,
                    dataType: 'date',
                  },
                  {
                    dataField: 'PO_NO',
                    caption: this.$t('po_no'),
                    allowEditing: false,
                  },
                   {
                    dataField: 'CRT_BY',
                    caption: this.$t('crt_by'),
                    allowEditing: false,
                  },
                   {
                    dataField: 'SUPPLIER_STATUS_NM',
                    caption: this.$t('status'),
                    allowEditing: false,
                  } ,
                   {
                    dataField: 'REMAIN_QTY',
                    caption: this.$t('remain_qty'),
                    allowEditing: false,
                     dataType: 'number',
                  } ,
                   {
                    dataField: 'PK',
                    caption: this.$t('pk'),
                    allowEditing: false,
                    visible: false,
                  },
                ]"
              />
            </v-col>
          </v-row>
      </v-col>
      <v-col :md="cols_right">
          <v-row class="pt-1" dense>
             <BaseButton btn_type="icon" :icon_type="this.isShowLeft == true ? 'menu_left' : 'menu_right'" icon_color="success" @onclick="onShowLeft" />

            <v-spacer></v-spacer>
            <i style="color:red; "> {{$t('remain')}}: {{masterObj.REMAIN_QTY}}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</i>
             
           
           
                <BaseButton icon_type="print" :btn_text="$t('print')" @onclick="onClickButtonPrint()" :disabled="isProcessing" v-show="false"/>
                <BaseButton icon_type="confirm" :btn_text="$t('accept')" @onclick="onClickButtonAccpet()" :disabled="isProcessing" />
                <BaseButton icon_type="cancel" :btn_text="$t('not_accept')" @onclick="onClickButtonCancel()" :disabled="isProcessing" />
                <BaseButton icon_type="file_lock" :btn_text="$t('close')" @onclick="onClickButtonClose()" :disabled="isProcessing" />
                <BaseButton icon_type="process" :btn_text="$t('finish')" @onclick="onClickButtonDeli()" :disabled="isProcessing" />
          
          </v-row>
          <v-row class="pt-1" dense>
            <v-col md="4">
              <BaseInput readonly  :label="$t('po_no')" v-model="masterObj.PO_NO" />
            </v-col>
             <v-col md="4">
              <BaseDatePicker  :label="$t('po_date')" v-model="masterObj.PO_DATE" />
            </v-col>

            <v-col md="4">
              <BaseInput readonly  :label="$t('other_status')" v-model="masterObj.SUPPLIER_STATUS" />
            </v-col>
            <v-col md="4">
              <BaseInput readonly  :label="$t('supplier')" v-model="masterObj.PARTNER_NAME" />
            </v-col>
             <v-col md="4">
              <BaseInput readonly number :label="$t('vat')" v-model="masterObj.TAX_RATE" />
            </v-col>
            <v-col md="4">
              <BaseInput readonly number :label="$t('total_amount')" v-model="masterObj.TOTAL_AMT" />
            </v-col>
           
            <v-col md="12">
              <BaseInput readonly  :label="$t('description')" v-model="masterObj.SUPPLIER_NOTE" />
            </v-col>
          </v-row>
          <v-row class="pt-1"  dense>
            
            <v-col md="12" align="right" dense>
              <div class="d-flex justify-end">
                <BaseButton icon_type="process" :btn_text="$t('confirm_all')" @onclick="onClickButtonConfirmAll()" :disabled="isProcessing" />
                <BaseButton icon_type="process" :btn_text="$t('un_confirm_all')" @onclick="onClickButtonUnConfirmAll()" :disabled="isProcessing"/>
              </div>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col>
                <!--  -->
                <DataGridView
               
                ref="grdDetail1"
              
                :auto_load="false"
                :per_height="40"
                :filter_paras="[
                  masterObj.PK,
                ]"
               sel_procedure="LG_SEL_PU3010060_3"
              @cellClickData="OncellClickGridD"
               
                :header="[
                  {
                    dataField: 'SEQ',
                    caption: this.$t('seq'),
                    allowEditing: false,
                  },
                 
                   {
                    dataField: 'ITEM_CODE',
                    caption: this.$t('item_code'),
                    allowEditing: false,
                  },
                   {
                    dataField: 'ITEM_NAME',
                    caption: this.$t('item_name'),
                    allowEditing: false,
                  } ,
                  {
                    dataField: 'PO_QTY',
                    caption: this.$t('po_qty'),
                    allowEditing: false,
                    dataType: 'number',
                  } ,
                  {
                    dataField: 'REMAIN_QTY',
                    caption: this.$t('re_mained_qty'),
                    allowEditing: false,
                    dataType: 'number',
                  } ,
                  {
                    dataField: 'DELI_QTY',
                    caption: this.$t('delivery_qty'),
                    allowEditing: false,
                    dataType: 'number',
                  } ,
                  {
                    dataField: 'UOM',
                    caption: this.$t('UOM'),
                    allowEditing: false,
                  } ,
                  {
                    dataField: 'UNIT_PRICE',
                    caption: this.$t('unit_price'),
                    allowEditing: false,
                    dataType: 'number',
                  } ,
                  {
                    dataField: 'TOTAL_AMT',
                    caption: this.$t('total_amount'),
                    allowEditing: false,
                    dataType: 'number',
                  } ,
                   {
                    dataField: 'TLG_PO_PO_D_PK',
                    caption: this.$t('pk'),
                    allowEditing: false,
                    visible: false,
                  },
                ]"
              />
            </v-col>
          </v-row>
          <v-row class="pt-1"  dense>
            <v-col md="12" align="right" dense>
              <div class="d-flex justify-end" dense>
                <BaseButton icon_type="new" :btn_text="$t('new')" @onclick="onClickButtonDNew()" :disabled="masterObj.SUPPLIER_STATUS_CODE != 3" />
                <BaseButton icon_type="delete" :btn_text="$t('btn_del')" @onclick="onClickButtonDDEL()" :disabled="masterObj.SUPPLIER_STATUS_CODE != 3" />
                <BaseButton icon_type="save" :btn_text="$t('update')" @onclick="onClickButtonDSave()" :disabled="masterObj.SUPPLIER_STATUS_CODE != 3" />
              </div>
            </v-col>
          </v-row>
          <v-row class="pt-1" dense>
            <v-col>
                <!-- sel_procedure="LG_SEL_PU3010060_1" -->
                <DataGridView
               
                ref="grdDetail2"
              
                :auto_load="false"
                :per_height="40"
                :filter_paras="[
                  DETAIL_ROW.TLG_PO_PO_D_PK,
                ]"
                sel_procedure="LG_SEL_PU3010060_4"
                upd_procedure="LG_UPD_PU3010060_4"
                :update_paras="[
                    'TLG_PO_PO_DD_PK',
                    'TLG_PO_PO_D_PK',
                    'TLG_PO_PO_M_PK',

                        'DELI_TIMES',
                        'DELIVERY_DT',
                        'ITEM_CODE',
                        'ITEM_NAME',
                        'PO_QTY',
                        'REMAIN_QTY',
                        'DELI_QTY',
                        'CONFIRM_YN',
                        'UOM',
                        'UNIT_PRICE',
                        'TOTAL_AMT'

                      ]"
               
                :header="[
                  {
                    dataField: 'DELI_TIMES',
                    caption: this.$t('delivery_time'),
                    allowEditing: false,
                  },
                  {
                    dataField: 'DELIVERY_DT',
                    caption: this.$t('delivery_date'),
                    allowEditing: true,
                    dataType: 'date'
                  },
                   {
                    dataField: 'ITEM_CODE',
                    caption: this.$t('item_code'),
                    allowEditing: false,
                  },
                   {
                    dataField: 'ITEM_NAME',
                    caption: this.$t('item_name'),
                    allowEditing: false,
                  } ,
                  {
                    dataField: 'PO_QTY',
                    caption: this.$t('po_qty'),
                    allowEditing: false,
                    dataType: 'number',
                  } ,
                  {
                    dataField: 'REMAIN_QTY',
                    caption: this.$t('re_mained_qty'),
                    allowEditing: false,
                    dataType: 'number',
                  } ,
                  {
                    dataField: 'DELI_QTY',
                    caption: this.$t('delivery_qty'),
                    allowEditing: true,
                    dataType: 'number',
                  } ,
                   {
                    dataField: 'CONFIRM_YN',
                    caption: this.$t('confirm_yn'),
                    allowEditing: true,
                     lookup: {
                        valueExpr: 'KEY',
                        displayExpr: 'TEXT',
                        dataSource: [
                              {
                                KEY: 'Y',
                                TEXT: 'Y'
                              },
                              {
                                KEY: 'N',
                                TEXT: 'N'
                              }
                        ]
                      }
                  } ,
                  {
                    dataField: 'UOM',
                    caption: this.$t('UOM'),
                    allowEditing: false,
                  } ,
                  {
                    dataField: 'UNIT_PRICE',
                    caption: this.$t('unit_price'),
                    allowEditing: false,
                    dataType: 'number',
                  } ,
                  {
                    dataField: 'TOTAL_AMT',
                    caption: this.$t('total_amount'),
                    allowEditing: false,
                    dataType: 'number',
                  } ,
                  {
                    dataField: 'INCOME_YN',
                    caption: this.$t('income_yn'),
                    allowEditing: false,
                  } ,
                   {
                    dataField: 'TLG_PO_PO_DD_PK',
                    caption: this.$t('pk'),
                    allowEditing: false,
                    visible: false,
                  },
                   {
                    dataField: 'TLG_PO_PO_D_PK',
                    caption: this.$t('pk'),
                    allowEditing: false,
                    visible: false,
                  },
                   {
                    dataField: 'TLG_PO_PO_M_PK',
                    caption: this.$t('pk'),
                    allowEditing: false,
                    visible: false,
                  },
                ]"
              />
            </v-col>
          </v-row>

          
      </v-col>
    </v-row>
    
  </v-container>
</template>

<script>


export default {
  layout: "default",
  middleware: "user",

  components: {
   
  },
  data: () => ({
    seft: this,
    F_FROM_DT:"",
    F_TO_DT:"",
    F_PO_NO:"",
    FSTATUS:"",


    lstStatus: [],

    masterObj: {
       _rowstatus: "",
      PK: "",
      PO_NO: "",
      PO_DATE:"",
      
      SUPPLIER_STATUS:"",
      SUPPLIER_STATUS_CODE:"",
      PARTNER_NAME:"",
      TAX_RATE:"",
      TOTAL_AMT:"",
      SUPPLIER_NOTE:"",
      REMAIN_QTY: "",
    },

    DETAIL_ROW: [] ,

    isShowLeft: true,
    cols_right: 9,
    cols_left: 3,
    
  }),
  created() {
    
  },
  watch: {
    
  },
  mounted() {    
    
    this.getListCodes();    
    /*TODO: */
  },
  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    
     
  },
  methods: {
    
    onShowLeft() {
      if (this.isShowLeft) {
        $(".clsLeft").hide();
        this.isShowLeft = false;
        this.cols_right = 12;
      } else {
        $(".clsLeft").show();
        this.isShowLeft = true;
        if (this.windowWidth > 1919) {
          this.cols_left = 3;
          this.cols_right = 9;
        } else {
          this.cols_left = 3;
          this.cols_right = 9;
        }
      }
    },

    async getListCodes(){
      const dso = {
        type: "list",
        selpro: "LG_SEL_PU3010060_STATUS",
        para: [this.user.PK] 
      };
      this.lstStatus = await this._dsoCall(dso, "select", false);      
      if (this.lstStatus.length > 0) {
        this.FSTATUS = this.lstStatus[0].PK;
      }
       
    },

    OncellClickGridLeft(data){
      if (this.$refs.grdMaster.getSelectRowsData().length > 0) {
        let row = this.$refs.grdMaster.getSelectRowsData()[0];
        this.masterObj.PK = row.PK;
        

        this.$nextTick(() => {
          this.onControl();
        });
      }
      
    },

    


    async onControl(type = "select") {
      if (type == "update") {
        if (this.masterObj.PK) {
          this.masterObj._rowstatus = "UPDATE";
        } else {
          this.masterObj._rowstatus = "INSERT";
        }
      
      }

      if (type == "delete") {
        this.masterObj._rowstatus = "DELETE";
       
      }

      const dso = {
        type: "control",
        selpro: "LG_SEL_PU3010060_2",
        updpro: "LG_UPD_PU3010060_2",
        para: [this.masterObj.PK],
        elname: [
          "_rowstatus",
          "PK",
          "PO_NO",
          "PO_DATE",
          "SUPPLIER_STATUS",
          "PARTNER_NAME",
          "TAX_RATE",
          "TOTAL_AMT",
          "SUPPLIER_NOTE",
        ],
        data: this.masterObj,
      };
      //"update"
      let row = await this._dsoCall(
        dso,
        type == "select" ? "select" : "update",
        false
      );
      if (row) {
        // let oldPK =

        this.masterObj = {
          ...row,
        };
        this.DETAIL_ROW = [];
        this.$refs.grdDetail2.Clear();

        // this.masterObj = {
        //   PK: "",
        // };

        if (type === "select") {
          this.$refs.grdDetail1.loadData();
        
        } else if (type === "update") {
          //update parent pk  all row
          let newPK = this.masterObj.PK;
           this.$refs.grdDetail1.loadData();
         
        } else if (type === "delete") {
          this.$refs.grdDetail1.Clear();
          
        }
      }
    },
    OncellClickGridD(data){
        this.DETAIL_ROW = data;
        this.$refs.grdDetail2.loadData();
    },
    onClickButtonDNew(){
      let s = this;
   
      this.$refs.grdDetail2.addRowStruct({
        DELI_TIMES: s.$refs.grdDetail2.getDataSource().length + 1,
        DELIVERY_DT: new Date().toISOString().substr(0, 10).replace(/-/gi, ''),
        ITEM_CODE: s.DETAIL_ROW.ITEM_CODE,
        ITEM_NAME: s.DETAIL_ROW.ITEM_NAME,
        PO_QTY:  s.DETAIL_ROW.PO_QTY,
        REMAIN_QTY: s.DETAIL_ROW.REMAIN_QTY,
        DELI_QTY: s.DETAIL_ROW.REMAIN_QTY,
        CONFIRM_YN: 'N',
        UOM: s.DETAIL_ROW.UOM,
        UNIT_PRICE: s.DETAIL_ROW.UNIT_PRICE,
        TOTAL_AMT: s.DETAIL_ROW.TOTAL_AMT,
        TLG_PO_PO_DD_PK: new Date().toISOString().substr(0, 10).replace(/-/gi, ''),
        TLG_PO_PO_D_PK: s.DETAIL_ROW.TLG_PO_PO_D_PK,
        TLG_PO_PO_M_PK: s.masterObj.PK

      });
    },
    onClickButtonDDEL(){
        this.$refs.grdDetail2.deleteRows();
    },
    onClickButtonDSave(){
      
        this.$refs.grdDetail2.setValueColumnIfNull("TLG_PO_PO_D_PK", this.DETAIL_ROW.TLG_PO_PO_D_PK);
        this.$refs.grdDetail2.setValueColumnIfNull("TLG_PO_PO_M_PK", this.masterObj.PK);
          this.$refs.grdDetail2.saveData();
    },

    onClickButtonPrint(){
      //TODO
    },

    onClickButtonAccpet(){


      this.onCONFIRM("ACCEPT");
    },

    onClickButtonCancel(){
      this.onCONFIRM("NOT_ACCEPT");
    },

    onClickButtonClose(){
       this.onCONFIRM("CLOSE");
    },

    onClickButtonDeli(){
       this.onCONFIRM("DELIVERED");
    },

    onClickButtonConfirmAll(){
      this.onCONFIRM("CONFIRM_ALL");
    },

    onClickButtonUnConfirmAll(){
        this.onCONFIRM("UN_CONFIRM_ALL");
    },


    async onCONFIRM( status ) {
      const dso = {
        type: "process",
        updpro: "CW_PRO_PU3010060_CONFIRM",
        para: [status , this.masterObj.PK],
      };
      const result = await this._dsoCall(dso, "process", false);
      if (result != undefined) {
        this.isRefresh = 1;
        this.onControl();
      }
    },


    



    
  

  },
};
</script>


