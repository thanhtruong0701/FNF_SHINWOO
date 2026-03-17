<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-card  class="px-1 py-2">
      <v-row align="center" justify="space-between" no-gutters>
        <v-tabs center-active color="red" class="py-0" v-model="modelReg.TAB_KEY">
          <v-tab key="0">{{$t('register_dc')}}</v-tab>
          <v-tab key="1">{{$t('update_dc')}}</v-tab>
          <v-tab-item key="0">
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="3" class="px-1 py-2">
                <v-text-field dense hide-details :label="$t('partner')" v-model="modelReg.PARTNER_NAME" placeholder=" "/>
              </v-col>
              <v-col md="3" class="px-1 py-2" align="right">
                <v-text-field dense hide-details :label="$t('item_type')" v-model="modelReg.ITEM_TYPE" placeholder=" "/>
              </v-col>
              <v-col md="3" class="px-1 py-2" align="right">
                
              </v-col>
              <v-col md="3" class="px-1 py-2" align="right">
                <v-btn icon tile :color="currentTheme"  @click="onClickButton('btnSearchReg')" :title="$t('btn_search')" :disabled="isProcessing">
                  <v-icon>mdi-magnify</v-icon>
                </v-btn>
                <v-btn icon tile color="success" :disabled="isProcessing" @click="onClickButton('btnAddNewReg')">
                  <v-icon>mdi-plus-thick</v-icon>
                </v-btn>
                <v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="onClickButton('btnSaveReg')">
                  <v-icon>mdi-content-save</v-icon>
                </v-btn>
                <v-btn icon tile color="error" :disabled="isProcessing" @click="onClickButton('btnDelReg')">
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="12">
                <DxDataGrid column-resizing-mode="widget" ref="refGrdRegister" 
                      :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdRegister" 
                      :height="limitHeightGrd1" :no-data-text="$t('no_data')"
                      :paging="{ pageSize: 300 }"
                      :show-borders="true" :show-column-lines="true" :show-row-lines="true"
                      @init-new-row="initNewRow" @row-inserted="rowInserted" @row-updated="checkUpdated" :onCellPrepared="onCellPrepared">
                      
                      <DxEditing mode="cell" :allow-updating="true" startEditAction="dblClick" />
                      <DxSelection mode="multiple" show-check-boxes-mode="none" />
                      <DxKeyboardNavigation :edit-on-key-press="true" />

                      <DxColumn data-field="PK" :visible="false"
                          dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="TCO_BUSPARTNER_PK" :visible="false"
                          dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="PARTNER_ID" :caption="$t('partner_id')" 
                                  data-type="string" :allow-editing="false" width="10%" css-class="cell-align-left"/>
                      <DxColumn data-field="PARTNER_NAME" :caption="$t('partner_name')"
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn data-field="TLG_IT_SPEC_PK" :visible="false"
                          dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="SPEC_ID" :caption="$t('spec_id')"
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn data-field="SPEC_NM" :caption="$t('spec_nm')"
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn data-field="RATE_1" :caption="$t('dc_rate_1')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="true" css-class="cell-align-right"/>
                      <DxColumn data-field="RATE_2" :caption="$t('dc_rate_2')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="true" css-class="cell-align-right"/>
                      <DxColumn data-field="RATE_3" :caption="$t('dc_rate_3')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="true" css-class="cell-align-right"/>
                      <DxColumn data-field="RATE_4" :caption="$t('dc_rate_4')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="true" css-class="cell-align-right"/>
                      <DxColumn data-field="DESCRIPTION" :caption="$t('description')"
                                  data-type="string" :allow-editing="true" width="13%" css-class="cell-align-left"/>
                      <DxColumn data-field="CRT_BY" :caption="$t('crt_by')"
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn data-field="CREATE_DT" :caption="$t('create_dt')"
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                </DxDataGrid>
              </v-col>
            </v-row>
          </v-tab-item>
          <v-tab-item key="1">
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="3" class="px-1 py-0">
                <v-row align="center" justify="space-between" no-gutters>
                  <v-col md="6" class="px-1 py-2">
                    <date-picker :defaultType="null" :label="$t('from_dt')" @returnValue="modelUpd.FROM_DT = $event" placeholder=" "></date-picker>
                  </v-col>
                  <v-col md="6" class="px-1 py-2">
                    <date-picker :defaultType="null" :label="$t('to_dt')" @returnValue="modelUpd.TO_DT = $event" placeholder=" "></date-picker>
                  </v-col>
                </v-row>
              </v-col>
              <v-col md="2" class="px-1 py-2">
                <v-text-field dense hide-details :label="$t('partner')" v-model="modelUpd.PARTNER_NAME" placeholder=" "/>
              </v-col>
              <v-col md="2" class="px-1 py-2">
                <v-text-field dense hide-details :label="$t('so_no')" v-model="modelUpd.SO_NO" placeholder=" "/>
              </v-col>
              <v-col md="2" class="px-1 py-2" align="right">
                <v-text-field dense hide-details :label="$t('item')" v-model="modelUpd.ITEM" placeholder=" "/>
              </v-col>
              <v-col md="2" class="px-1 py-2" align="right">
                <v-select v-model="modelUpd.ACC_GET_DATA" :items="dataList.lstAccGetData" item-text="CODEDESC" item-value="CODEKEY" :label="$t('acc_get_data')"
                      placeholder=" " persistent-hint dense hide-details />
              </v-col>
              <v-col md="1" class="px-1 py-2" align="right">
                <v-btn icon tile :color="currentTheme"  @click="onClickButton('btnSearchUpd')" :title="$t('btn_search')" :disabled="isProcessing">
                  <v-icon>mdi-magnify</v-icon>
                </v-btn>
                 <v-btn icon tile :color="currentTheme"  @click="onClickButton('btnUpdateDCRate')" :title="$t('btnupdatedcrate')" :disabled="isProcessing">
                  <v-icon>mdi-shape-plus</v-icon>
                </v-btn>
              </v-col>
            </v-row>
            <v-row align="center" justify="space-between" no-gutters>
              <v-col md="12">
                <DxDataGrid column-resizing-mode="widget" ref="refGrdUpdate" 
                      :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdUpdate" 
                      :height="limitHeightGrd1" :no-data-text="$t('no_data')"
                      :show-borders="true" :show-column-lines="true" :show-row-lines="true">
                      <DxPaging :enabled="false" />
                      <DxSelection mode="multiple"/>
                      <DxColumn data-field="SO_NO" :caption="$t('so_no')"
                                  data-type="string" :allow-editing="false" width="10%" css-class="cell-align-left"/>
                      <DxColumn data-field="ORDER_DT" :caption="$t('order_dt')" 
                                  data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="80" css-class="cell-align-center"/>
                      <DxColumn data-field="ACC_GET_YN" :caption="$t('acc_get_yn')"
                                  data-type="string" :allow-editing="false" width="10%" css-class="cell-align-left"/>
                      <DxColumn data-field="ITEM_CODE" :caption="$t('item_code')"
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn data-field="ITEM_NAME" :caption="$t('item_name')" 
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn data-field="ORD_QTY" :caption="$t('ord_qty')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="UNIT_PRICE" :caption="$t('u_price')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="DISCOUNT_RATE_1" :caption="$t('so_rate_1')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="DISCOUNT_RATE_2" :caption="$t('so_rate_2')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="DISCOUNT_RATE_3" :caption="$t('so_rate_3')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="DISCOUNT_RATE_4" :caption="$t('so_rate_4')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="SO_CRT_DT" :caption="$t('so create dt')"
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn data-field="PARTNER_ID" :caption="$t('partner_id')"
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn data-field="PARTNER_NAME" :caption="$t('partner_name')"
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn data-field="SPEC_NM" :caption="$t('spec_name')"
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn data-field="RATE_1" :caption="$t('dc_rate_1')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="RATE_2" :caption="$t('dc_rate_2')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="RATE_3" :caption="$t('dc_rate_3')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="RATE_4" :caption="$t('dc_rate_4')" width="8%"
                                    dataType="number" format="###,###,###.##" :allow-editing="false" css-class="cell-align-right"/>

                      <DxColumn data-field="DC_CRT_DT" :caption="$t('dc_crt_dt')"
                                  data-type="string" :allow-editing="false" width="13%" css-class="cell-align-left"/>
                      <DxColumn data-field="TLG_CO_SALEORDER_D_PK" :visible="false"
                          dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="TLG_CO_SALEORDER_M_PK" :visible="false"
                          dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="SPEC02_PK" :visible="false"
                          dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="CUST_PK" :visible="false"
                          dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                      <DxColumn data-field="OPERATE_SEQ" :visible="false"
                          data-type="string" :allow-editing="false" css-class="cell-align-left"/>
                </DxDataGrid>
              </v-col>
            </v-row>
          </v-tab-item>
        </v-tabs>
      </v-row>
    </v-card>
    <partner-dialog ref="refPartnerDialog"  @callBackData="callBackPartner" />
    <delete-confirm-dialog ref="refDeleteConfirm" :dialogInfo="[$t('do_you_want_delete'),'warning']" @onConfirm="onDelete('DETAIL')" />
    <updatedc-confirm-dialog ref="refUpdateDCConfirm" :dialogInfo="[$t('do_you_want_update_dc_rate')]" @onConfirm="onUpdateDCRate()" />
  </v-container>
</template>

<script>

import CellGridTextField from '@/components/table/CellGridTextField'
import CellGridSelect from '@/components/table/CellGridSelect'
import CellGridCheckbox from '@/components/table/CellGridCheckbox'
import CellGridDatePicker from '@/components/table/CellGridDatePicker'
import DatePicker from '@/components/control/DatePicker';
import PartnerDialog from '@/components/part/20/10/2010015_partner'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
export default {
  layout: 'default',
  middleware: 'user',

  components: { CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                'date-picker': DatePicker,
                'partner-dialog': PartnerDialog,
                'delete-confirm-dialog': ConfirmDialog,
                'updatedc-confirm-dialog': ConfirmDialog},
  data: () => ({
    dataList: {lstAccGetData: []},
    modelReg: {ITEM_TYPE: "", PARTNER_NAME: "", TAB_KEY: ""},
    modelUpd: {FROM_DT: "", TO_DT: "", ITEM: "", PARTNER_NAME: "", SO_NO: "", ACC_GET_DATA: ""},
    dsGrdRegister: [],
    dsGrdUpdate: [],
    dsGrdItemType: [],
    OPERATE_SEQ: "",
  }),
  created() {
		/*TODO: */

  },
  watch: {
    
  },
  mounted(){
    /*TODO: */
    this.onBindDataList();
    this.DSO_GRD_2010015('select');
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    limitHeightGrd1() { return this.windowHeight-200 },
	},
  methods: {
    onBindDataList(){
      this.dataList.lstAccGetData.unshift({CODEKEY: "Y", CODEDESC: "Y"});
      this.dataList.lstAccGetData.unshift({CODEKEY: "N", CODEDESC: "N"});
      this.dataList.lstAccGetData.unshift({CODEKEY: "", CODEDESC: ""});
      this.modelUpd.ACC_GET_DATA = "";
    },
    onChangeField(obj){
      
    },
    onClickButton(obj){
      switch(obj){
        case 'btnSearchReg':
          this.DSO_GRD_2010015_1('select');
          break;
        case 'btnSearchUpd':
          this.DSO_GRD_2010015_2('select');
          break;
        case 'btnAddNewReg':
          this.$refs.refPartnerDialog.dialogIsShow = true;
          break;
        case 'btnSaveReg':
            this.DSO_GRD_2010015_1('update');
          break;
        case 'btnDelReg':
          
          this.$refs.refDeleteConfirm.dialogIsShow = true;
          /*let arrRowSelected =  this.$refs.refGrdRegister.instance.getSelectedRowsData();
            let isUpdate = false;
            for(let i = 0; i < arrRowSelected.length; i++){
              if(this._hasValue(arrRowSelected[i].PK)){
                let arrIdx = this.dsGrdRegister.findIndex(e => e.PK == arrRowSelected[i].PK);
                this.dsGrdRegister[arrIdx]._rowstatus = 'DELETE';
                isUpdate = true;
              }else{
                let arrIdx = this.dsGrdRegister.findIndex(e => e.RowID == arrRowSelected[i].RowID);
                this.dsGrdRegister.splice(arrIdx,1);
              }
            }
            
            if(isUpdate){
              this.DSO_GRD_2010015_1('update');
            }*/
          break;
          case 'btnUpdateDCRate':
            this.$refs.refUpdateDCConfirm.dialogIsShow = true;
            
            break;
      }
    },
    onUpdateDCRate(){
      let arrRowSelected =  this.$refs.refGrdUpdate.instance.getSelectedRowsData();
      this.OPERATE_SEQ = this._uniqueID();
      for(let i = 0; i < arrRowSelected.length; i++){
        let arrIdx = this.dsGrdUpdate.findIndex(e => e.TLG_CO_SALEORDER_D_PK == arrRowSelected[i].TLG_CO_SALEORDER_D_PK);
        this.dsGrdUpdate[arrIdx]._rowstatus = 'UPDATE';
        this.dsGrdUpdate[arrIdx].OPERATE_SEQ = this.OPERATE_SEQ ;
      }
            
      this.DSO_GRD_2010015_2('update', true);
    },
    onDelete(obj){
      switch(obj){
        case 'DETAIL':
          let arrRowSelected =  this.$refs.refGrdRegister.instance.getSelectedRowsData();
          let isUpdate = false;
          for(let i = 0; i < arrRowSelected.length; i++){
            if(this._hasValue(arrRowSelected[i].PK)){
              let arrIdx = this.dsGrdRegister.findIndex(e => e.PK == arrRowSelected[i].PK);
              this.dsGrdRegister[arrIdx]._rowstatus = 'DELETE';
              isUpdate = true;
            }else{
              let arrIdx = this.dsGrdRegister.findIndex(e => e.RowID == arrRowSelected[i].RowID);
              this.dsGrdRegister.splice(arrIdx,1);
            }
          }
            
          if(isUpdate){
            this.DSO_GRD_2010015_1('update');
          }
          break;
      }
    },
    callBackPartner(objData){
      if(objData){
        objData.forEach(item => {
          this.dsGrdItemType.forEach(ItemType =>{
            let insertRow = {};
            insertRow.PK = "";         
            insertRow.TCO_BUSPARTNER_PK = item.PK;
            insertRow.PARTNER_ID = item.PARTNER_ID;
            insertRow.PARTNER_NAME = item.PARTNER_NAME;
            insertRow.TLG_IT_SPEC_PK = ItemType.PK;
            insertRow.SPEC_ID = ItemType.SPEC_ID;
            insertRow.SPEC_NM = ItemType.SPEC_NM;

            insertRow._rowstatus = "INSERT";
            insertRow.RowID = this._uniqueID();
            this.dsGrdRegister.unshift(insertRow);
          });
          
        });
      }
    },
    onCellPrepared(e) {
      if (e.rowType == "data" && (e.column.dataField == "RATE_1" || e.column.dataField == "RATE_2" 
                                  || e.column.dataField == "RATE_3" || e.column.dataField == "RATE_4" )) {

        e.cellElement.style.backgroundColor = "#F9FBE7";
      }
    },

    async DSO_GRD_2010015(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010015',
        para: [this.modelReg.ITEM_TYPE]
      }
      let row = await this._dsoCall(dso, 'select', false);
      if (row) {
        this.dsGrdItemType = row ;
      }
    },
    
    async DSO_GRD_2010015_1(action = 'update') {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010015_1',
        updpro: 'LG_UPD_2010015_1',
        para: [this.modelReg.PARTNER_NAME, this.modelReg.ITEM_TYPE],
        elname: [ '_rowstatus', 'PK', 'TCO_BUSPARTNER_PK', 'TLG_IT_SPEC_PK', 'RATE_1', 'RATE_2', 'RATE_3', 'RATE_4', 'DESCRIPTION'],
        data: this.dsGrdRegister
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.dsGrdRegister = row ;
      }
    },
    async DSO_GRD_2010015_2(action = 'update', update_dc = false) {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_2010015_2',
        updpro: 'LG_UPD_2010015_2',
        para: [this.modelUpd.PARTNER_NAME, this.modelUpd.SO_NO, this.modelUpd.ITEM, this.modelUpd.ACC_GET_DATA, this.modelUpd.FROM_DT, this.modelUpd.TO_DT],
        elname: [ '_rowstatus', 'TLG_CO_SALEORDER_M_PK', 'OPERATE_SEQ'],
        data: this.dsGrdUpdate
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.dsGrdUpdate = row;
        if(update_dc){
          this.LG_PRO_2010015_1();
        }
      }
    },
    async LG_PRO_2010015_1(action = 'update', update_dc = false) {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_2010015_1',
        para: [this.OPERATE_SEQ],
      }
      let row = await this._dsoCall(dso, action, false);
      if (row) {
        this.showNotification("success", "Information", this.$t('update_dc_rate_success'));
      }
    },
    initNewRow(e) {
      e.data._rowstatus = "INSERT";
    },

    rowInserted(e) {
      this.dsGrdFinishGood.unshift(e.data);
      this.dsGrdFinishGood.pop();
    },

    checkUpdated(e) {
      if (!e.cancel) {
        if (e.data._rowstatus !== "INSERT") {
          e.data._rowstatus = "UPDATE";
        }
      }
    },
	},
}
</script>
