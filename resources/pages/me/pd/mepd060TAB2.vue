<template>
<v-container fluid v-resize="onResize">
  <v-card class="px-5 py-3 mb-3">
    <v-row class="pt-1" dense>
      <v-col md="2">
        <v-text-field :readonly="showMapping" :clearable="!showMapping" :background-color="showMapping ? 'grey lighten-2' : ''" ref="txtScanGDReq" v-model="txtScanGDReq" autofocus @keypress.enter="onScanGDReq()" dense :hide-details="true" :outlined="false" :label="$t('scan_gd_request')" />
      </v-col>
      <v-col md="1" class="d-flex justify-start">
        <BaseButton icon_type="bc_scan" :btn_text="$t('scan')" @onclick="onScanGDReq()" />
      </v-col>
      <v-col md="2">
        <BaseInput :label="$t('so_list')" v-model="txtSOList" readonly/>
      </v-col>
      <v-col md="2">
        <BaseInput :label="$t('item_list')" v-model="txtItemList" readonly/>
      </v-col>
      <v-col md="1">
      </v-col>
      <v-col md="2">
        <v-text-field :readonly="showMapping" :clearable="!showMapping" :background-color="showMapping ? 'grey lighten-2' : ''" ref="txtScanBuyerPallet" v-model="txtScanBuyerPallet" @keypress.enter="onScanBuyerPallet()" dense :hide-details="true" :outlined="false" :label="$t('scan_buyer_pallet')" />
      </v-col>
      <v-col md="2" class="d-flex justify-start">
        <BaseButton icon_type="bc_scan" :btn_text="$t('scan')" @onclick="onScanBuyerPallet()" />
        <v-spacer></v-spacer>
        <BaseButton icon_type="clear" :btn_text="$t('clear')" @onclick="onClear()" />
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
                <v-text-field ref="txtBoxBarCode_2" v-model="txtBoxBarCode_2" autofocus @keypress.enter="onScanPallet_2('1')" dense :hide-details="true" :outlined="false" :clearable="true" :label="$t('scan_internal_fg_box')" />
              </v-col>
              <v-col md="4">     
                <BaseInput  :label="$t('item')" v-model="txtItem01_2" readonly></BaseInput>        
              </v-col>
              <v-col md="2">     
                <BaseInput  :label="$t('cavity')" v-model="txtCavity01_2" readonly></BaseInput>        
              </v-col>
              <v-col md="2">     
                <BaseInput  :label="$t('box_qty')" v-model="txtQty01_2" readonly></BaseInput>        
              </v-col>
            </v-row>                                
          </v-col>
          <v-col md="6">      
            <v-row class="pt-1" dense>        
              <v-col md="4">
                <v-text-field ref="txtBuyerBarcode_2" v-model="txtBuyerBarcode_2" @keypress.enter="onScanPallet_2('2')" dense :hide-details="true" :outlined="false" :clearable="true" :label="$t('scan_buyer_box')" />
              </v-col>
            <v-col md="4">     
                <BaseInput  :label="$t('item')" v-model="txtItem02_2" readonly></BaseInput>        
              </v-col>
              <v-col md="2">     
                <BaseInput  :label="$t('cavity')" v-model="txtCavity02_2" readonly></BaseInput>        
              </v-col>
              <v-col md="2">     
                <BaseInput  :label="$t('box_qty')" v-model="txtQty02_2" readonly></BaseInput>        
              </v-col>
            </v-row>                                
          </v-col>
        </v-row>  
        <v-row class="pt-1" dense>
          <v-col md="4">              
          </v-col>
          <v-col md="2">
            <BaseDatePicker v-model="mapDate_2" default :label="$t('date')"></BaseDatePicker>            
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
          <v-col md="4" class="d-flex justify-end"> 
            <BaseButton icon_type="save" :btn_text="$t('mapping')" @onclick="onMapping_2"/>             
            <BaseButton icon_type="confirm" :btn_text="$t('confirm')" @onclick="onConfirm_2"/>
            <BaseButton icon_type="clear" :btn_text="$t('clear')" @onclick="onClear_2"/>
          </v-col>
        </v-row>
        <v-row class="pt-1" dense>
          <v-col md="12">
            <DataGridView
              ref="grdMapping01_2"          
              select_mode="MultipleHideBox"
              :auto_load="true"
              :max_height="heightGrdDetail - 90"      
              @setDataSource="onAfterLoadMapping01_2"
              sel_procedure="LG_SEL_MEPD060_TAB02_MAP_NOCACHE"
              upd_procedure=""
              :filter_paras="[this.txtRandPointID_2]" 
              :header="[
                {dataField: 'SEQ',caption: this.$t('seq'), allowEditing: false, alignment: 'center' },
                {dataField: 'INT_ITEM_BC',caption: this.$t('internal_fg_box'), allowEditing: false, alignment: 'center'},
                {dataField: 'INT_BOX_QTY',caption: this.$t('internal_fg_box_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0},                                        
                {dataField: 'BUYER_ITEM_BC',caption: this.$t('buyer_box'), allowEditing: false, alignment: 'center', },
                {dataField: 'BUYER_BOX_QTY',caption: this.$t('buyer_box_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
                {dataField: 'MAP_QTY',caption: this.$t('map_qty'), allowEditing: false, alignment: 'center', dataType: 'number', formatFloat: 0, },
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
  <EmployeeDialog ref="refEmployeeDialog" @callBackData="callBackEmployee" :multiSelectMode="false" />
</v-container>
</template>

<script>
export default {
  name: "pallet-creation-dialog",
  components: {
    CancelPalletConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    DeleteMapConfirmDialog: () => import("@/components/dialog/ConfirmDialog"),
    EmployeeDialog: () => import("@/components/dialog/EmployeeDialog"),
  },

  props: {},

  data: () => ({
    empName: null,
    empPK: null,
    
    txtBoxBarCode_2: null,
    txtBuyerBarcode_2: null,
    txtPK01_2: null,
    txtItem01_2: null,
    txtCavity01_2: null,
    txtQty01_2: null,
    txtPK02_2: null,
    txtItem02_2: null,
    txtCavity02_2: null,
    txtQty02_2: null,
    mapDate_2: '',
    txtRandPointID_2: 0,
    txtRandExecKey_2: 0,

    txtScanGDReq: null,
    txtSOList: null,
    txtItemList: null,
    txtScanBuyerPallet: null,
    txtScanBuyerPallet_2: null,
    showMapping: false,
  }),
  async created() {
    this.onCreateRand_2();
  },

  mounted(){
    console.log(this.user);
    this.empPK = this.user.THR_ABEMP_PK;
    this.empName = this.user.THR_ABEMP_PK ? this.user.USER_NAME : "";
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
    txtScanBuyerPallet_2(val){
      if (val){
        this.showMapping = true;
      }
      else{
        this.showMapping = false;
      }
    }
  },

  methods: {
    async onScanGDReq(){
      if(this.showMapping){
        return;
      }

      if(!this.txtScanBuyerPallet_2){
        await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD060_TAB02_SCAN_GD_REQ", para: [this.txtScanGDReq]}, "update", false).then((res) => {
          if(res.length){
            console.log(res);
            let key = "", so_list = "", item_list = "";
            res.forEach(row => {
              so_list += key + row.PO_NO;
              item_list += key + row.ITEM_CODE;
              key = ", ";
            });

            this.txtSOList = so_list;
            this.txtItemList = item_list;
            this.$refs.txtScanBuyerPallet.focus();
          }
          else{
            this.showNotification("danger", this.$t("warning"), this.$t("scan_gd_request_is_not_available"), 100);
          }
        });
      }
    },
    
    async onScanBuyerPallet(){
      if(this.showMapping){
        return;
      }

      if(this.txtScanBuyerPallet_2){
        this.$refs.txtScanGDReq.focus();
      }
      else{
        await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD060_TAB02_SCAN_PALLET", para: [this.txtScanBuyerPallet, this.txtSOList, this.txtItemList]}, "update", false).then((res) => {
          if(res.length){
            console.log(res);

            this.txtSOList = res[0].PO_NO;
            this.txtItemList = res[0].ITEM_CODE;
            this.txtScanBuyerPallet = res[0].PALLET_SCAN;
            this.txtScanBuyerPallet_2 = res[0].PALLET_SCAN;
            this.$refs.txtBoxBarCode_2.focus();
          }
          else{
            this.showNotification("danger", this.$t("warning"), this.$t("scan_buyer_pallet_barcode_is_not_available"), 100);
          }
        });
      }
    },

    async onScanPallet_2(scan_type){
      if (this.txtBoxBarCode_2 == "" && scan_type == '1') {
            this.showNotification(
              "warning",
              this.$t("please_input_item_barcode"),
              "",
              4000
            );
          }
       if (this.txtBuyerBarcode_2 == "" && scan_type == '2') {
            this.showNotification(
              "warning",
              this.$t("please_input_item_barcode"),
              "",
              4000
            );
          }  else {
            const res = await this._callProcedure(
                    "LG_PRO_MEPD060_TAB02_SCAN_NOCACHE",
                    [
                      scan_type,
                      this.txtSOList, this.txtScanBuyerPallet_2,
                      scan_type == '1' ? this.txtBoxBarCode_2 :  this.txtBuyerBarcode_2,
                      this.txtRandPointID_2
                    ]
                  );
                  if (res.length > 0) {
                    if (res[0].STATUS == `000`) {
                      if (scan_type == '1')
                      {
                       
                          this.txtPK01_2 = res[0].PK;
                          this.txtItem01_2 = res[0].ITEM_CODE;                       
                          this.txtCavity01_2 = res[0].CAVITY_CODE;                       
                          this.txtQty01_2 = res[0].BOX_QTY;                       
                        
                      }
                      else
                      {
                          this.txtPK02_2 = res[0].PK;
                          this.txtItem02_2 = res[0].ITEM_CODE;                       
                          this.txtCavity02_2 = res[0].CAVITY_CODE;                       
                          this.txtQty02_2 = res[0].BOX_QTY; 
                          this.txtBuyerBarcode_2 = res[0].ITEM_BC;
                      }
                      // this.$refs.grdDetail01.loadData();
                      // this.$refs.grdDetail02.loadData();
                      // this.$refs.grdMapping01_2.loadData();
                      
                    } else {
                      if (res[0].STATUS_NM != null && res[0].STATUS_NM != "") {
                        this.showNotification(
                          "danger",
                          res[0].STATUS_NM,
                          "",
                          4000
                        );
                      
                         if (scan_type == '1')
                          {
                            this.txtBoxBarCode_2 = null;
                            this.$refs.txtBoxBarCode_2.focus();                                                  
                          }
                          else
                          {
                            this.txtBuyerBarcode_2 = null;
                            this.$refs.txtBuyerBarcode_2.focus(); 
                          }

                      }
                    }
                  }
          }
    },

    async onMapping_2(){
      if(!this._hasValue(this.txtPK01_2)){
        this.showNotification("danger", this.$t("warning"), this.$t("please_scan_internal_box"), 100);
        return;
      }
      if(!this._hasValue(this.txtPK02_2)){
        this.showNotification("danger", this.$t("warning"), this.$t("please_scan_buyer_box"), 100);
        return;
      }
      if(this.txtItem01_2 != this.txtItem02_2){
        this.showNotification("danger", this.$t("warning"), this.$t("item_not_same"), 100);
        return;
      }
      if(this.txtQty01_2 != this.txtQty02_2){
        this.showNotification("danger", this.$t("warning"), this.$t("qty_not_same"), 100);
        return;
      }


        await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD060_TAB02_MAP_NOCACHE", para: [this.txtRandPointID_2, this.txtPK01_2, this.txtPK02_2]}, "update", false).then((res) => {
          if(res.length){
              if (this._hasValue(res[0].STATUS)) {
                this.showNotification(res[0].STATUS == "1" ? "success" : "warning",res[0].STATUS_NM);
              }                     
              this.$refs.grdMapping01_2.loadData();
              
          }
        });
    },

    async onConfirm_2(){
      if(!this.empPK){
        this.showNotification("danger", this.$t("warning"), this.$t("please_choose_checker"), 100);
        return;
      }
      if(!this._hasValue(this.mapDate_2)){
        this.showNotification("danger", this.$t("warning"), this.$t("please_choose_date"), 100);
        return;
      }

      if(this.$refs.grdMapping01_2.getDataSource().length > 0){
         this.txtRandExecKey_2 = new Date().getTime().toString() + (parseInt(Math.random() * 1000) + 1).toString();
        await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD060_TAB02_CONFIRM_NOCACHE", para: [this.txtRandExecKey_2,this.txtRandPointID_2, this.mapDate_2, this.empPK]}, "update", false).then((res) => {
          if(res.length){
              if (this._hasValue(res[0].STATUS)) {
                this.showNotification(res[0].STATUS == "1" ? "success" : "warning",res[0].STATUS_NM);
              }                     
            this.onNew_2();
          }
        });
      }
      else{
        this.showNotification("danger", this.$t("warning"), this.$t("no_mapping_data"), 100);
      }
    },

    async onClear_2(){
         this.txtRandExecKey_2 = new Date().getTime().toString() + (parseInt(Math.random() * 1000) + 1).toString();
        await this._dsoCall({type: "process", updpro: "LG_PRO_MEPD060_TAB02_CLEAR", para: [this.txtRandPointID_2]}, "update", false).then((res) => {
          if(res.length){
              if (this._hasValue(res[0].STATUS)) {
                this.showNotification(res[0].STATUS == "1" ? "success" : "warning",res[0].STATUS_NM);
              }                     
            this.onNew_2();
          }
        });
      
    },

    onNew_2()
    {
      this.onCreateRand_2();
      this.$refs.grdMapping01_2.Clear();
      this.onClearControl_2();
    },

    onAfterLoadMapping01_2(){
    },
    
    onCreateRand_2() {
      this.txtRandPointID_2 = new Date().getTime().toString() + (parseInt(Math.random() * 1000) + 2).toString();
    },

    callBackEmployee(data){
      this.empPK = data.PK;
      this.empName = data.FULL_NAME;
    },

    onClear(){                                              
      this.txtScanGDReq = null;
      this.txtScanBuyerPallet = null;
      this.txtScanBuyerPallet_2 = null;
      this.txtSOList = null;
      this.txtItemList = null;
      this.onClearControl_2();
      this.$refs.txtScanGDReq.focus();    
    },

    onClearControl_2()
    {
      this.txtScanGDReq = '';
      this.txtScanBuyerPallet = '';
      this.txtScanBuyerPallet_2 = '';
      this.txtSOList = '';
      this.txtItemList = '';
      this.txtBoxBarCode_2 = '';
      this.txtPK01_2 = '';
      this.txtItem01_2 = '';
      this.txtCavity01_2 = '';
      this.txtQty01_2 = 0;
      this.txtBuyerBarcode_2 = '';
      this.txtPK02_2 = '';
      this.txtCavity02_2 = '';
      this.txtItem02_2 = '';
      this.txtQty02_2 = 0;
    },
  },
};
</script>