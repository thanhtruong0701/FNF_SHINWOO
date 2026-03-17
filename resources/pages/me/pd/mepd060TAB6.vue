<template>
<v-container fluid v-resize="onResize">
  <v-card class="px-5 py-3 mb-3">
    <v-row class="pt-1" dense>
      <v-col md="2">
        <v-text-field :readonly="showMapping" :clearable="!showMapping" :background-color="showMapping ? 'grey lighten-2' : ''" ref="txtScanSO" v-model="txtScanSO" autofocus @keypress.enter="onScanSO()" dense :hide-details="true" :outlined="false" :label="$t('scan_sale_order')" />
      </v-col>
      <v-col md="1" class="d-flex justify-start">
        <BaseButton icon_type="bc_scan" :btn_text="$t('scan')" @onclick="onScanSO()" />
      </v-col>
      <v-col md="2">
        <BaseInput :label="$t('sale_order')" v-model="txtSaleOrder" readonly/>
      </v-col>
      <v-col md="1">
        <BaseInput :label="$t('item_code')" v-model="txtItemCode" readonly/>
      </v-col>
      <v-col md="2">
        <BaseInput :label="$t('item_name')" v-model="txtItemName" readonly/>
      </v-col>
      <v-col md="1">
        <BaseInput :label="$t('so_lot_no')" v-model="txtSoLotNo" readonly/>
      </v-col>
      <v-col md="1">
        <BaseInput :label="$t('so_pallet_count')" v-model="txtSoBoxCount" readonly/>
      </v-col>
      <v-col md="1">
        <BaseInput :label="$t('so_box_qty')" v-model="txtSoBoxQty" readonly/>
      </v-col>
      <v-col md="1" class="d-flex justify-end">
        <BaseButton icon_type="clear" :btn_text="$t('clear')" @onclick="onClear_2()" />
      </v-col>
    </v-row>
  </v-card>
  <v-card class="px-5 py-0 mb-3" v-show="showMapping">
    <v-row class="pt-1" dense>
      <v-col md="12">      
        <v-row class="pt-1" dense>  
          <v-col md="6">      
            <v-row class="pt-1" dense>        
              <v-col md="4">
                <v-text-field ref="txtBoxBarCode" v-model="txtBoxBarCode" autofocus @keypress.enter="onScanPallet('1')" dense :hide-details="true" :outlined="false" :clearable="true" :label="$t('scan_internal_fg_box')" />
              </v-col>
              <v-col md="6">     
                <BaseInput  :label="$t('item')" v-model="txtItem01" readonly></BaseInput>        
              </v-col>
              <v-col md="2">     
                <BaseInput  :label="$t('box_qty')" v-model="txtQty01" readonly></BaseInput>        
              </v-col>
            </v-row>                                
          </v-col>
          <v-col md="6">      
                                    
          </v-col>
        </v-row>  
        <v-row class="pt-1" dense>             
              <v-col md="5">
                <v-text-field ref="txtBuyerBarcode" v-model="txtBuyerBarcode" @keypress.enter="onScanPallet('2')" dense :hide-details="true" :outlined="false" :clearable="true" :label="$t('scan_buyer_box')" />
              </v-col>
              <v-col md="2">     
                <BaseInput  :label="$t('item')" v-model="txtItem02" readonly></BaseInput>        
              </v-col>
              <v-col md="1">     
                <BaseInput  :label="$t('lot_no')" v-model="txtLotNo02" readonly></BaseInput>        
              </v-col>
              <v-col md="1">     
                <BaseInput  :label="$t('box_seq')" v-model="txtBCSeq02" readonly></BaseInput>        
              </v-col>
              <v-col md="1">     
                <BaseInput  :label="$t('box_qty')" v-model="txtQty02" readonly></BaseInput>        
              </v-col>
              <v-col md="1">     
                <BaseInput  :label="$t('pallet_seq')" v-model="txtPalletSeq02" readonly></BaseInput>        
              </v-col>
              <v-col md="1">     
                <BaseInput  :label="$t('yyyymmdd')" v-model="txtYYYYMMDD02" readonly></BaseInput>        
              </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="4">              
          </v-col>
          <v-col md="1">
            <BaseDatePicker v-model="mapDate" default :label="$t('date')"></BaseDatePicker>            
          </v-col>
          <v-col md="2">
            <BaseInput readonly :label="$t('checker')" v-model="empName" :placeholder="$t('doubleclick_to_get_checker')" @dblClick="$refs.refEmployeeDialog.dialogIsShow = true;">
              <template v-slot:append>
                <div class="d-flex">
                  <BaseIcon icon_size icon_type="popup" @click="$refs.refEmployeeDialog.dialogIsShow = true;" />
                </div>
              </template>
            </BaseInput>
          </v-col>
          <v-col md="5" class="d-flex justify-end"> 
            <BaseCheckbox :label="$t('auto_mapping')" v-model="autoMappingYN" class="ml-12"/>
            <v-spacer></v-spacer>
            <BaseButton icon_type="save" :btn_text="$t('mapping')" @onclick="onMapping" v-show="!autoMappingYN"/>             
            <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onConfirm"/>
            <BaseButton icon_type="delete" :btn_text="$t('delete')" @onclick="onDelete"/>
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <DataGridView
              ref="grdMapping01"          
              select_mode="MultipleHideBox"
              :auto_load="true"
              :max_height="heightGrdDetail"      
              @setDataSource="onAfterLoadMapping01"
              sel_procedure="LG_SEL_MEPD060_TAB06_MAP_NOCACHE"
              upd_procedure="LG_UPD_MEPD060_TAB06_MAP_NOCACHE"
              :filter_paras="[this.txtRandPointID]"
              :update_paras="['PK']"
              :header="[
                {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center' },
                {caption: $t('internal_pallet_infor'),alignment: 'center',
                  columns: [
                    {dataField: 'INT_ITEM_BC',caption: this.$t('box_no'), allowEditing: false, alignment: 'center'},
                    {dataField: 'INT_BOX_QTY',caption: this.$t('box_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0},
                    {dataField: 'INT_BOX_SEQ',caption: this.$t('box_seq'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0},
                    {dataField: 'MAP_QTY',caption: this.$t('map_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },            
                  ],
                },
                {caption: $t('buyer_pallet_infor'),alignment: 'center',
                  columns: [    
                    {dataField: 'BUYER_ITEM_BC',caption: this.$t('box_no'), allowEditing: false, alignment: 'center', },
                    {dataField: 'BUYER_BOX_QTY',caption: this.$t('box_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
                    {dataField: 'BUYER_BOX_SEQ',caption: this.$t('box_seq'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
                    {dataField: 'BUYER_LOT_NO',caption: this.$t('lot_no'), allowEditing: false},
                    {dataField: 'BUYER_PALLET_SEQ',caption: this.$t('pallet_seq'), allowEditing: false},
                    {dataField: 'BUYER_BOX_DATE',caption: this.$t('yyyymmdd'), allowEditing: false},   
                  ],
                },
              
                {dataField: 'ITEM_CODE',caption: this.$t('item_code'), allowEditing: false},
                {dataField: 'ITEM_NAME',caption: this.$t('item_name'), allowEditing: false},
                {dataField: 'UOM',caption: this.$t('uom'), allowEditing: false, alignment: 'center'},
                {dataField: 'CRT_DT',caption: this.$t('mapping_time'), allowEditing: false},
              ]"
            />
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </v-card>
  <CancelPalletConfirmDialog ref="refCancelPalletConfirm" :dialogInfo="[$t('do_you_want_cancel_pallet'),'warning']" @onConfirm="onCancelPallet()" />
  <EmployeeDialog ref="refEmployeeDialog" @callBackData="callBackEmployee" :multiSelectMode="false" />
</v-container>
</template>

<script>
export default {
  name: "pallet-creation-dialog",
  components: {
    CancelPalletConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
  },

  props: {},

  data: () => ({
    empName: null,
    empPK: null,
    
    txtBoxBarCode: null,
    txtBuyerBarcode: null,
    txtPK01: null,
    txtItem01: null,
    txtCavity01: null,
    txtQty01: null,
    txtPK02: null,
    txtItem02: null,
    txtLotNo02: null,
    txtQty02: null,
    mapDate: '',
    txtRandPointID: 0,
    txtRandExecKey: 0,

    txtBCSeq02: null,
    txtPalletSeq02: null,
    txtYYYYMMDD02: null,

    autoMappingYN: true,

    txtScanSO: null,
    txtSaleOrderDetailPK: null,
    txtSaleOrder: null,
    txtItemCode: null,
    txtItemName: null,
    txtSoLotNo: null,
    txtSoBoxCount: null,
    txtSoBoxQty: null,
    showMapping: false,
  }),
  async created() {
    this.onCreateRand();
  },

  mounted(){
    this.empPK = this.user.THR_ABEMP_PK;
    this.empName = this.user.THR_ABEMP_PK ? this.user.USER_NAME : "";
    this.$refs.txtBoxBarCode.focus();
  },

  computed: {
    user() {
      return this.$store.getters["auth/user"];
    },
    heightGrdDetail() {
      return this.windowHeight * 0.65;
    },
  },

  watch: {
    txtSaleOrder(val){
      if (val){
        this.showMapping = true;
      }
      else{
        this.showMapping = false;
      }
    }
  },

  methods: {
    async onScanSO(){
      if(this.showMapping){
        return;
      }

      if(!this.txtSaleOrder){
        await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD060_TAB06_SCAN_SO", para: [this.txtScanSO]}, "update", false).then((res) => {
          if(res.length){
            this.txtSaleOrderDetailPK = res[0].PK;
            this.txtSaleOrder = res[0].SLIP_NO;
            this.txtItemCode = res[0].ITEM_CODE;
            this.txtItemName = res[0].ITEM_NAME;
            this.txtSoLotNo =  res[0].BUYER_LOT_NO;
            this.txtSoBoxCount =  res[0].BOX_COUNT;
            this.txtSoBoxQty =  res[0].BOX_QTY;
            this.$refs.txtBoxBarCode.focus();            
          }
          else{
            this.showNotification("danger", this.$t("warning"), this.$t("scan_sale_order_is_not_available"), 100);
          }
        });
        this.txtScanSO = null;
      }
    },
    
    onCreateRand() {
      this.txtRandPointID = new Date().getTime().toString() + (parseInt(Math.random() * 1000) + 1).toString();
    },

    async onScanPallet(scan_type){
      if (this.txtBoxBarCode == "" && scan_type == '1') {
            this.showNotification(
              "warning",
              this.$t("please_input_item_barcode"),
              "",
              4000
            );
          }
       if (this.txtBuyerBarcode == "" && scan_type == '2') {
            this.showNotification(
              "warning",
              this.$t("please_input_item_barcode"),
              "",
              4000
            );
          }  else {
            const res = await this._callProcedure(
                    "LG_PRO_MEPD060_TAB06_SCAN",
                    [
                      scan_type,
                      this.txtSaleOrder, this.txtItemCode,
                      scan_type == '1' ? this.txtBoxBarCode :  this.txtBuyerBarcode,
                      this.txtRandPointID,
                      'Y',
                      this.txtSaleOrderDetailPK
                    ]
                  );
                  if (res.length > 0) {
                    if (res[0].STATUS == `000`) {
                      if (scan_type == '1')
                      {
                       
                          this.txtPK01 = res[0].PK;
                          this.txtItem01 = res[0].ITEM_CODE;                       
                          this.txtCavity01 = res[0].CAVITY_CODE;                       
                          this.txtQty01 = res[0].BOX_QTY;                       
                        
                          this.txtBuyerBarcode = null;
                          this.$refs.txtBuyerBarcode.focus();
                      }
                      else
                      {
                          this.txtPK02 = res[0].PK;
                          this.txtItem02 = res[0].ITEM_CODE;                       
                          this.txtLotNo02 = res[0].LOT_SEQ;
                          this.txtBCSeq02 = res[0].BOX_SEQ;                        
                          this.txtQty02 = res[0].BOX_QTY; 
                          this.txtPalletSeq02 = res[0].PALLET_SEQ;
                          this.txtYYYYMMDD02 = res[0].BOX_DATE;
                          this.txtBuyerBarcode = res[0].ITEM_BC;

                          if(this.autoMappingYN){
                            this.onMapping();
                          }
                      }
                      
                    } else {
                      if (res[0].STATUS_NM != null && res[0].STATUS_NM != "") {
                        this.showNotification(
                          "danger",
                          res[0].STATUS_NM,
                          "",
                          4000
                        );
                      }
                    }
                  }
                  
          }
    },

    async onMapping(){
      if(!this._hasValue(this.txtPK01)){
        this.showNotification("danger", this.$t("warning"), this.$t("please_scan_internal_box"), 100);
        return;
      }
      if(!this._hasValue(this.txtPK02)){
        this.showNotification("danger", this.$t("warning"), this.$t("please_scan_buyer_box"), 100);
        return;
      }
      if(this.txtItem01 != this.txtItem02){
        this.showNotification("danger", this.$t("warning"), this.$t("item_not_same"), 100);
        return;
      }
      if(this.txtQty01 != this.txtQty02){
        this.showNotification("danger", this.$t("warning"), this.$t("qty_not_same"), 100);
        return;
      }

      await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD060_TAB06_MAP", para: [this.txtRandPointID, this.txtPK01, this.txtPK02, 'Y', this.txtBuyerBarcode, this.txtSaleOrderDetailPK ]}, "update", false).then((res) => {
        if(res.length){
            if (this._hasValue(res[0].STATUS)) {
              if (res[0].STATUS == "000") 
              {
                this.showNotification(res[0].STATUS == "000" ? "success" : "warning",res[0].STATUS_NM); 
                this.onClearControl();
                this.$refs.grdMapping01.loadData();               
              } 
              else
              {
                this.showNotification("danger", this.$t("warning"), res[0].STATUS_NM, 100);
              }
             
            }
            
            
        }
      });
    },

    async onConfirm(){
      if(!this.empPK){
        this.showNotification("danger", this.$t("warning"), this.$t("please_choose_checker"), 100);
        return;
      }
      if(!this._hasValue(this.mapDate)){
        this.showNotification("danger", this.$t("warning"), this.$t("please_choose_date"), 100);
        return;
      }

      if(this.$refs.grdMapping01.getDataSource().length > 0){
         this.txtRandExecKey = new Date().getTime().toString() + (parseInt(Math.random() * 1000) + 1).toString();
        await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD060_TAB06_CONFIRM", para: [this.txtRandExecKey,this.txtRandPointID, this.mapDate, this.empPK]}, "update", false).then((res) => {
          if(res.length){
              if (this._hasValue(res[0].STATUS)) {
                this.showNotification(res[0].STATUS == "1" ? "success" : "warning",res[0].STATUS_NM);
              }                     
            this.onNew();
          }
        });
      }
      else{
        this.showNotification("danger", this.$t("warning"), this.$t("no_mapping_data"), 100);
      }
    },

    async onDelete(){
      this.$refs.grdMapping01.deleteRows2();
    },
    
    async onClear_2(){
      this.txtRandExecKey = new Date().getTime().toString() + (parseInt(Math.random() * 1000) + 1).toString();
      await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD060_TAB06_CLEAR", para: [this.txtRandPointID]}, "update", false).then((res) => {
        if(res.length){
          if (this._hasValue(res[0].STATUS)) {
            this.showNotification(res[0].STATUS == "1" ? "success" : "warning",res[0].STATUS_NM);
          }
          this.onNew();
          this.txtScanSO = null;
          this.txtSaleOrder = null;
          this.txtItemCode = null;
          this.txtItemName = null;
          this.txtSoLotNo = null;
          this.txtSoBoxCount = null;
          this.txtSoBoxQty = null;
          this.showMapping = false;
        }
      });
    },

    onNew(){
      this.onCreateRand();
      this.$refs.grdMapping01.Clear();
     this.onClearControl();
    },

    onClearControl(){     
      this.txtBoxBarCode = null;
      this.txtPK01 = null;
      this.txtItem01 = null;
      this.txtCavity01 = null;
      this.txtQty01 = 0;
      this.txtBuyerBarcode = null;
      this.txtPK02 = null;
      this.txtLotNo02 = null;
      this.txtItem02 = null;
      this.txtQty02 = 0;
      this.txtBCSeq02 = null;
      this.$refs.txtBoxBarCode.focus();   
    },

    callBackEmployee(data){
      this.empPK = data.PK;
      this.empName = data.FULL_NAME;
    },

  },
};
</script>