<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-row>
      <v-col :md="isShowLeft ? 4 : 0" class="pa-1" v-show="isShowLeft">
        <v-card  class="pa-2 py-0" outlined tile>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="5" class="px-1 py-2">
              <date-picker :inputValue="modelSearch.FROM_DT" :label="$t('from_date')" @returnValue="modelSearch.FROM_DT = $event" />
						</v-col>
            <v-col md="5" class="px-1 py-2">
              <date-picker :inputValue="modelSearch.TO_DT" :label="$t('to_date')" @returnValue="modelSearch.TO_DT = $event" />
						</v-col>
						<v-col md="2" class="px-1 py-2">
							<v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearch')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
						</v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="12" class="px-1 py-2">
							<v-select v-model="modelSearch.COMPANY" :label="$t('company')" :items="dataList.lstCompany" item-value="CODEKEY" item-text="CODEDESC" 
                        @change="onChangeField('COMPANY_SEARCH')" placeholder=" " dense hide-details  />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="12" class="px-1 py-2">
							<v-select v-model="modelSearch.WH_PK" :label="$t('warehouse')" :items="dataList.lstWH_Search" item-value="PK" item-text="TEXT" 
                      placeholder=" "  dense hide-details  />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="9" class="px-1 py-2">
							<v-text-field :label="$t('slip_no_search')" v-model="modelSearch.SLIP_NO"  placeholder=" " clearable dense hide-details   />
						</v-col>
            <v-col md="3" class="px-1 py-2">
							<v-checkbox class="mt-0" :color="currentTheme" :label="$t('user_yn')" v-model="modelSearch.USER_YN"
                     dense hide-details/>
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" class="py-1">
              <DataGridView ref="refGrdSearch"  
                :header="[
                  {  dataField: 'PK', allowEditing: false, visible: false,  },
                  {  dataField: 'STATUS',  caption: this.$t('grd_status') , allowEditing: false, alignment:'center' },
                  {  dataField: 'SLIP_NO',  caption: this.$t('grd_slip_no') , allowEditing: false},
                  {  dataField: 'SLIP_DATE',  caption: this.$t('grd_slip_dt'), allowEditing: false,  
                      dataType: 'date', format:'yyyy-MM-dd', alignment:'center'},
                  {  dataField: 'LINE_NM',  caption: this.$t('grd_line') , allowEditing: false}
                ]"
                sel_procedure="LG_SEL_5040025"
                :max_height="windowHeight-290"
                :filter_paras="[this.modelSearch.FROM_DT, this.modelSearch.TO_DT,this.modelSearch.SLIP_NO,this.modelSearch.WH_PK,
                                this.user.THR_ABEMP_PK,this.modelSearch.USER_YN ? 'Y' : 'N', this.modelSearch.COMPANY, this.user.PK]"
                @cellClick="onCellClickGrdSearch"
              /> 
            </v-col>
          </v-row>
        </v-card>
      </v-col>
      <v-col :md="isShowLeft ? 8 : 12" class="pa-1">
        <v-card  class="pa-2 py-0"  outlined tile>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="1" class="px-1 py-2" align="left">
              <v-btn icon tile color="success" @click="isShowLeft = !isShowLeft" v-show="!isPopup" >
                <v-icon>{{ isShowLeft == true ? 'mdi-menu-left' : 'mdi-menu-right' }} </v-icon>
              </v-btn>
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-text-field :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" placeholder=" " readonly dense hide-details   />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <date-picker :inputValue="modelMaster.SLIP_DT" :label="$t('from_date')" @returnValue="modelMaster.SLIP_DT = $event" readonly placeholder=" " />
						</v-col>
            <v-col class="px-1 py-2" md="1" align="center">
              <b style="color:red; " >{{$t(modelMaster.STATUS)}}</b>
            </v-col>
            <v-col md="5" class="px-1 py-2" align="right">
							<v-btn icon tile color="success" v-show="!isPopup" :disabled="isProcessing" @click="onClickButton('btnAddNew')" dark>
                <v-icon>mdi-plus-thick</v-icon>
							</v-btn>
							<v-btn icon tile color="success" v-show="!isPopup" :disabled="isProcessing" @click="onClickButton('btnSave')" dark>
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
							<v-btn icon tile color="error" v-show="!isPopup" :disabled="isProcessing" @click="onClickButton('btnDelete')" dark>
                <v-icon>mdi-delete</v-icon>
              </v-btn>
              <v-btn icon tile color="#29B6F6" v-show="!isPopup" :disabled="isProcessing" @click="onClickButton('btnSubmit')" dark >
                <v-icon>mdi-check</v-icon>
              </v-btn>
						</v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters v-show="this._hasValue(DAYS) ? true : false">
            <v-col md="2" class="px-1 py-2">
              <date-picker :inputValue="modelMaster.INPUT_DT" :label="$t('input_dt')" @returnValue="modelMaster.INPUT_DT = $event" placeholder=" "></date-picker>
            </v-col>
            <v-col md="2"  class="px-1 py-2">
              <v-menu ref="menuInputHour" :close-on-content-click="false" :return-value.sync="modelMaster.INPUT_HOUR" 
                      transition="scale-transition" offset-y max-width="290px" min-width="290px">
                <template v-slot:activator="{ on, attrs }">
                  <v-text-field v-model="modelMaster.INPUT_HOUR" :label="$t('input_hour')" 
                              placeholder=" "  readonly hide-details  dense v-bind="attrs" v-on="on" ></v-text-field>
                </template>
                <v-time-picker v-model="modelMaster.INPUT_HOUR" full-width  @click:minute="$refs.menuInputHour.save(modelMaster.INPUT_HOUR)" ></v-time-picker>
              </v-menu>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field v-model="FROM_HOUR" :label="$t('from_hour')"
                              placeholder=" "  readonly hide-details  dense  ></v-text-field>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field v-model="TO_HOUR" :label="$t('to_hour')" 
                              placeholder=" "  readonly hide-details  dense ></v-text-field>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field v-model="DAYS" :label="$t('days')" placeholder=" " readonly dense hide-details/>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="4" class="px-1 py-2">
              <v-text-field v-model="modelMaster.REF_NO" :label="$t('ref_no')" placeholder=" " clearable dense hide-details   />
            </v-col>
            <v-col md="4" class="px-1 py-2">
              <v-select v-model="modelMaster.TLG_PB_LINE_PK" :label="$t('line')" item-value="PK" item-text="LINE_NAME" :items="dataList.lstLine" 
                        placeholder=" " dense hide-details  />
            </v-col>
            <v-col md="4" class="px-1 py-2">
              <v-text-field v-model="modelMaster.CHARGER_NM" :label="$t('charger_nm')" placeholder=" " readonly dense hide-details   />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="4" class="px-1 py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="2" class="px-1 py-2" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('WAREHOUSE')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="10" class="px-1 py-2" align="left">
                  <v-select v-model="modelMaster.WH_PK" :label="$t('warehouse')" item-value="PK" item-text="TEXT" :items="dataList.lstWH" 
                        placeholder=" " dense hide-details  />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="4" class="px-1 py-0">
              <v-select v-model="modelMaster.TLG_PO_DEPT_PK" :label="$t('dept')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstDept" 
                        placeholder=" " dense hide-details  />
            </v-col>
            <v-col md="4" class="px-1 py-0">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="2" class="px-1 py-2" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('PL_NM')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="10" class="px-1 py-2" align="left">
                  <v-text-field v-model="modelMaster.PL_NM" :label="$t('pl_nm')" @dblclick="onClickLabel('PL_NM')" 
                        placeholder=" " readonly clearable dense hide-details   />
                </v-col>
              </v-row>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" class="px-1 py-2">
              <v-textarea v-model="modelMaster.DESCRIPTION" :label="$t('description')" rows="1" placeholder=" " clearable dense hide-details   />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between">
            <v-col md="1" class="py-0">
              <v-btn class="ma-1" v-show="!isPopup" icon tile color="success" @click="isShowAllCol = !isShowAllCol">
								<v-icon>{{isShowAllCol ? 'mdi-eye' : 'mdi-eye-off' }}</v-icon>
							</v-btn>
            </v-col>
            <v-col md="3" class="py-0">
              
            </v-col>
            <v-col md="8" class="py-0" align="right">
              <v-btn icon v-show="!isPopup" :disabled="isProcessing" tile color="#E57373" @click="onClickButton('btnFreeItem')" :title="$t('btn_freeitem')">
                <v-icon>mdi-package-variant-closed</v-icon>
              </v-btn>
              <v-btn icon v-show="!isPopup" :disabled="isProcessing" tile color="success" @click="onClickButton('btnSaveDetail')" dark>
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
              <v-btn icon v-show="!isPopup" :disabled="isProcessing" tile color="error" @click="onClickButton('btnDeleteDetail')" dark>
                <v-icon>mdi-delete</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" class="pa-0">
            <v-col md="12"  class="py-1">
              <DataGridView ref="refGrdDetail"  
                :header="[
                  {  dataField: 'PK', allowEditing: false, visible: false },
                  {  dataField: 'TLG_ST_INCOME_RETURN_M_PK', allowEditing: false, visible: false },
                  {  dataField: 'SEQ', caption: this.$t('grd_seq') , allowEditing: true, },
                  {  dataField: 'REF_NO',  caption: this.$t('grd_ref_no') , allowEditing: true },
                  {  dataField: 'REF_TABLE_NM',  allowEditing: false, visible: false},
                  {  dataField: 'REF_TABLE_PK',  allowEditing: false, visible: false},
                  {  dataField: 'RETURN_ITEM_PK',  allowEditing: false, visible: false},
                  {  dataField: 'ITEM_CODE',  caption: this.$t('grd_item_code') , allowEditing: false},
                  {  dataField: 'ITEM_NAME',  caption: this.$t('grd_item_name') , allowEditing: false},
                  {  dataField: 'RETURN_UOM',  caption: this.$t('grd_uom') , allowEditing: true},
                  {  dataField: 'RETURN_QTY',  caption: this.$t('grd_qty') , allowEditing: true},
                  {  dataField: 'UNIT_PRICE',  caption: this.$t('grd_u_price') , allowEditing: true, visible:isShowAllCol },
                  {  dataField: 'ITEM_AMOUNT',  caption: this.$t('grd_item_amt') , allowEditing: true, visible:isShowAllCol},
                  {  dataField: 'LOT_NO',  caption: this.$t('grd_lotno') , allowEditing: true},
                  {  dataField: 'QTY_BC',  caption: this.$t('grd_qty_bc') , allowEditing: true},
                  {  dataField: 'PO_NO',  caption: this.$t('grd_pono') , allowEditing: true},
                  {  dataField: 'GRADE',  caption: this.$t('grd_grade') , allowEditing: true},
                  {  dataField: 'TLG_SA_SALEORDER_M_PK',  allowEditing: false, visible: false},
                  {  dataField: 'DESCRIPTION',  caption: this.$t('grd_description') , allowEditing: true},
                ]"
                sel_procedure="LG_SEL_5040025_2"
                upd_procedure ="LG_UPD_5040025_2"
                :max_height="windowHeight-390 + (this._hasValue(DAYS) ? 0 : 45)"
                :filter_paras="[this.modelMaster.PK]"
                :update_paras ="['PK','TLG_ST_INCOME_RETURN_M_PK','SEQ','REF_NO','REF_TABLE_NM','REF_TABLE_PK','RETURN_ITEM_PK','RETURN_UOM',
                                'RETURN_QTY','UNIT_PRICE','ITEM_AMOUNT','LOT_NO','QTY_BC', 'PO_NO', 'GRADE', 'TLG_SA_SALEORDER_M_PK', 'DESCRIPTION']"
                :onCellPrepared="onCellPreparedDetail"
              />
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <free-item-dialog ref="refFreeItemDialog"  @callBackData="callBackFreeItem"></free-item-dialog>
    <cost-center-dialog ref="refPLCenter" :companyPK="user.TCO_COMPANY_PK" @returnData="callBackPLCenter"></cost-center-dialog>
    <warehouse-location-dialog ref="refWHLoc" @callBackData="callBackLocation"></warehouse-location-dialog>
    <warehouse-dialog ref="refWarehouse" @callBackData="callBackWarehouse"></warehouse-dialog>
    <submit-confirm ref="refSubmitCf" :dialogInfo="[$t('do_you_want_submit')]" @onConfirm="onSubmit()"></submit-confirm>
    <delete-confirm ref="refDelMasterCf" :dialogInfo="[$t('do_you_want_delete'),'warning']" @onConfirm="onDelete('MASTER')"></delete-confirm>
    <delete-confirm ref="refDelDetailCf" :dialogInfo="[$t('do_you_want_delete'),'warning']" @onConfirm="onDelete('DETAIL')"></delete-confirm>
  </v-container>
</template>

<script>
import CellGridTextField from '@/components/table/CellGridTextField'
import CellGridSelect from '@/components/table/CellGridSelect'
import CellGridCheckbox from '@/components/table/CellGridCheckbox'
import CellGridDatePicker from '@/components/table/CellGridDatePicker'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
import CostCenterDialog from '@/components/dialog/CostCenterDialog'
import WarehouseLocationDialog from '@/components/dialog/WarehouseLocationDialog'
import FreeItemDialog from '@/components/dialog/FreeItemDialog'
import WarehouseDialog from '@/components/dialog/WarehouseDialog'
import DatePicker from '@/components/control/DatePicker';
import DataGridView from '@/components/control/DataGridView'
export default {
  layout: 'default',
  middleware: 'user',

  components: { CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, DataGridView,
                'cost-center-dialog': CostCenterDialog, 
                'warehouse-location-dialog': WarehouseLocationDialog, 
                'free-item-dialog': FreeItemDialog, 
                'warehouse-dialog': WarehouseDialog,
                'date-picker': DatePicker, 
                'submit-confirm': ConfirmDialog,
                'delete-confirm': ConfirmDialog},
  data: () => ({
    dataList: { lstCompany: [], lstWH_Search:[], lstWH: [], lstLine: [], lstDept: []},

    modelSearch : {FROM_DT: "", TO_DT: "", COMPANY: "", WH_PK: "", SLIP_NO: "", USER_YN: true},

    modelMaster: {_rowstatus: "", PK: "", WH_PK: "", SLIP_DT: "", REF_NO: "", CHARGER_PK: "", CHARGER_NM: "", DESCRIPTION: "",
                  TLG_PB_LINE_PK: "", SLIP_NO: "", PL_PK: "", PL_NM: "", STATUS: "", TLG_PO_DEPT_PK: "",
                  INPUT_DT: "", INPUT_HOUR: "", TCO_BUSPARTNER_PK: ""},
                  

    FROM_HOUR: "",
    TO_HOUR: "",
    DAYS: "",
    
    isShowLeft: true,
    isPopup: false,
    isShowAllCol: false,
  }),
  created() {
		/*TODO: */

  },
  watch: {
    
  },
  mounted(){
    /*TODO: */
    let today = new Date();
    this.modelSearch.FROM_DT = this._plusdate(today,"","d",-7);
    this.resetInputData();
    this.getListCodes();
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
	},
  methods: {
    async getListCodes(){
      this.LG_LST_5040025( ["COMPANY","",this.user.PK]);
      this.LG_LST_5040025( ["DEPT","",this.user.PK]);

      const lstTemp = await this._getCommonCode( 'LGIN0310',  this.user.TCO_COMPANY_PK  );
      if(lstTemp){
        if(lstTemp.length == 0) return;

        this.FROM_HOUR = lstTemp[0].VAL1;
        this.TO_HOUR = lstTemp[0].VAL2;
        this.DAYS = lstTemp[0].NUM1;
      }
    },
    resetInputData(){
      this.modelMaster = {_rowstatus: "", PK: "", WH_PK: "", SLIP_DT: this._CurrentDate('-'), REF_NO: "", CHARGER_PK: "", CHARGER_NM: "", DESCRIPTION: "",
                  TLG_PB_LINE_PK: "", SLIP_NO: "", PL_PK: "", PL_NM: "", STATUS: "", TLG_PO_DEPT_PK: "",
                  INPUT_DT: this._CurrentDate('-'), INPUT_HOUR: "", TCO_BUSPARTNER_PK: ""};
      let today = new Date();
      this.modelMaster.INPUT_HOUR = (today.getHours() <10 ? "0"+today.getHours() : today.getHours() )+":" 
                                    +(today.getMinutes()<10? "0"+today.getMinutes(): today.getMinutes());
      this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
      this.modelMaster.CHARGER_NM = this.user.EMP_ID+" - "+ this.user.USER_NAME;
      
		},
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.$refs.refGrdSearch.loadData();
          break;
        case 'btnAddNew':
          this.resetInputData();
          break;
        case 'btnSave':
          if(this._hasValue(this.modelMaster.PK)){
            this.modelMaster._rowstatus = "UPDATE";
          }else{
            this.modelMaster._rowstatus = "INSERT";
          }
          this.DSO_LG_5040025_1('update');
          break;
        case 'btnDelete':
          if(this._hasValue(this.modelMaster.PK)){
            this.$refs.refDelMasterCf.dialogIsShow = true;
          }
          break;
        case 'btnSaveDetail':
          if(this._hasValue(this.modelMaster.PK)){
            this.$refs.refGrdDetail.saveData();
          }else{
            this.onClickButton('btnSave');
          }
          
          break;
        case 'btnDeleteDetail':
          debugger
          break;  
        case 'btnFreeItem':
          this.$refs.refFreeItemDialog.dialogIsShow = true;
          break;
      }
    },
    onClickLabel(obj){
      switch(obj){
        case 'WAREHOUSE':
          this.$refs.refWarehouse.dialogIsShow = true;
          break;
      }
    },
    onChangeField(obj){
      switch(obj){
        case 'COMPANY':
          this.LG_LST_5040025( ["WAREHOUSE",this.modelSearch.COMPANY,this.user.PK]);
          this.LG_LST_5040025( ["LINE",this.modelSearch.COMPANY,this.user.PK]);
          break;
      }
    },
    onSubmit(){

    },
    onDelete(obj){
      switch(obj){
        case 'MASTER':
          this.modelMaster._rowstatus = "DELETE";
          this.DSO_LG_5040025_1('update');
          break;
        case 'DETAIL':

          break;
      }
    },
    callBackWarehouse(objData){
      if(objData){
        this.modelMaster.WH_PK = objData.PK;
      }
    },
    callBackFreeItem(objData){
      if(objData){
        objData.forEach(item => {
          this.$refs.refGrdDetail.addRowStruct({
                       PK:"",
                       TLG_ST_INCOME_RETURN_M_PK: this.modelMaster.PK,
                       SEQ: "",
                       REF_NO:"",
                       REF_TABLE_NM:"",
                       REF_TABLE_PK:"",
                       RETURN_ITEM_PK: item.TLG_IT_ITEM_PK,
                       ITEM_CODE: item.ITEM_CODE,
                       ITEM_NAME: item.ITEM_NAME,
                       RETURN_UOM: item.UOM,
                       RETURN_QTY:"",
                       UNIT_PRICE: item.SALE_PRICE,
                       ITEM_AMOUNT:"",
                       LOT_NO:"",
                       QTY_BC:"",
                       PO_NO:"",
                       GRADE:"",
                       TLG_SA_SALEORDER_M_PK:"",
                       DESCRIPTION:"",
                      });
        });
      }
    },
    callBackPLCenter(objData){
      if(objData){
        this.modelMaster.PL_PK = objData.PK;
        this.modelMaster.PL_NM = objData.CODE +" * "+ objData.NAME;
      }
    },
    callBackLocation(objData){
      if(objData){
        /*this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"TLG_IN_WHLOC_PK", objData.TLG_IN_WHLOC_PK);
        this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"WHLOC_NM", objData.LOC_NAME);
        this.$refs.refGrdDetail.instance.saveEditData();*/
      }
    },
    onCellClickGrdSearch(e){
      this.modelMaster.PK = e.data.PK;
      this.DSO_LG_5040025_1('select');
      this.$refs.refGrdDetail.loadData();
    },
    onCellPreparedDetail(e) {
      if (e.rowType == "data" ) {
        e.cellElement.style.backgroundColor = "#F9FBE7";
      }
    },
    async DSO_LG_5040025_1(action= 'update'){
      const dso = {
        type: "control",
        selpro: "LG_SEL_5040025_1",
        updpro: "LG_UPD_5040025_1",
        para: [this.modelMaster.PK],
        elname: ["_rowstatus", "PK", "WH_PK", "SLIP_DT", "REF_NO", "CHARGER_PK", "DESCRIPTION", 
                  "TLG_PB_LINE_PK", "PL_PK", "TLG_PO_DEPT_PK", "INPUT_DT", "INPUT_HOUR", "TCO_COMPANY_PK"],
        data: this.modelMaster
      };
      let row = await this._dsoCall(dso, action, false);
      
      if (row) {
        if(this.modelMaster._rowstatus == "DELETE"){
          this.resetInputData();
        }else{
          this.modelMaster = { ...row };
          if(action == 'update'){
            /*for(let i = 0; i < this.dsGrdDetail.length; i++){
              this.dsGrdDetail[i].TLG_GD_OUTGO_M_PK = this.modelMaster.PK;
            }
            this.DSO_LG_5010020_2();
            */
          }
        }
      }
    },
    async LG_LST_5040025(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_5040025',
        para: _param
			}
			switch(_param[0]){
        case "COMPANY":
          this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
          this.modelSearch.COMPANY = this.dataList.lstCompany.length >0 ? this.dataList.lstCompany[0].CODEKEY : "";
          this.onChangeField('COMPANY');
        break;
        case "WAREHOUSE":
          const lstTemp = await this._dsoCall(dso, 'select', false);
          this.dataList.lstWH_Search = [...lstTemp];
          this.dataList.lstWH_Search.unshift({PK: "", TEXT: "All"});
          this.dataList.lstWH = [...lstTemp];

          this.modelSearch.WH_PK = "";
          this.modelMaster.WH_PK = this.dataList.lstWH.length >0 ? this.dataList.lstWH[0].PK : "";
          break;
        case "LINE":
          this.dataList.lstLine = await this._dsoCall(dso, 'select', false);
          this.modelMaster.TLG_PB_LINE_PK = this.dataList.lstLine.length >0 ? this.dataList.lstLine[0].PK : "";
        break;
        case "DEPT":
          this.dataList.lstDept = await this._dsoCall(dso, 'select', false);
          this.modelMaster.TLG_PO_DEPT_PK = this.dataList.lstDept.length >0 ? this.dataList.lstDept[0].CODEKEY : "";
        break;
      }
    },
  }
}
</script>
