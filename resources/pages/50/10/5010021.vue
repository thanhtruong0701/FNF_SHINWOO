<template>
  <v-container fluid class="px-0 pt-0" v-resize="onResize" >
    <v-row lign="center" justify="space-between" no-gutters>
      <v-col :md="isShowLeft ? 4 : 0" class="pa-1" v-show="isShowLeft">
        <v-card  class="pa-1" outlined tile>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="10" class="px-1 py-2">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="5" class="pa-0">
                  <date-picker :inputValue="modelSearch.FROM_DT" :label="$t('from_date')" @returnValue="modelSearch.FROM_DT = $event" placeholder=" "></date-picker>
                </v-col>
                <v-col md="2" class="pa-0" align="center">
                  ~
                </v-col>
                <v-col md="5" class="pa-0">
                  <date-picker :inputValue="modelSearch.TO_DT" :label="$t('to_date')" @returnValue="modelSearch.TO_DT = $event" placeholder=" "></date-picker>
                </v-col>
              </v-row>
            </v-col>
						<v-col md="2" class="px-1 py-2">
							<v-btn icon tile dark :color="currentTheme"  @click="onClickButton('btnSearch')">
                <v-icon>mdi-magnify</v-icon>
              </v-btn>
						</v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="6" class="px-1 py-2">
							<v-select id="lstCompanySearch" v-model="modelSearch.COMPANY" :label="$t('company')" :items="dataList.lstCompany" item-value="CODEKEY" item-text="CODEDESC" 
                      placeholder=" "  @change="onChangeField('lstCompanySearch')" dense cache-items hide-details />
						</v-col>
            <v-col md="6" class="px-1 py-2">
							<v-select v-model="modelSearch.WH_PK" :label="$t('warehouse')" :items="dataList.lstWH" item-value="CODEKEY" item-text="CODEDESC" 
                      placeholder=" "  dense hide-details />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="6" class="px-1 py-2">
							<v-text-field :label="$t('item')" v-model="modelSearch.ITEM" placeholder=" " clearable dense hide-details  />
						</v-col>
            <v-col md="6" class="px-1 py-2">
							<v-text-field :label="$t('slip_no_search')" v-model="modelSearch.SLIP_NO" placeholder=" " clearable dense hide-details  />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="4" class="px-1 py-2">
              <v-select id="lstCompanySearch" v-model="modelSearch.DATA_TYPE" :label="$t('data_type')" :items="dataList.lstDataType" item-value="CODEKEY" item-text="CODEDESC" 
                      placeholder=" "  dense cache-items hide-details />
						</v-col>
            <v-col md="4" class="px-1 py-2">
              <v-select id="lstCompanySearch" v-model="modelSearch.STATUS" :label="$t('status')" :items="dataList.lstStatus" item-value="CODEKEY" item-text="CODEDESC" 
                      placeholder=" "  dense cache-items hide-details />
						</v-col>
            <v-col md="4" class="px-1 py-2">
							<v-checkbox dense hide-details class="mt-0" :color="currentTheme" :label="$t('user_yn')" v-model="modelSearch.v_user_yn" />
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" class="pa-0">
              <DxDataGrid column-resizing-mode="widget" ref="refGrdSearch" 
                :allow-column-resizing="true" :cache-enabled="false" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdSearch" 
                :height="heightGrdSearch" :no-data-text="$t('no_data', 'common')"
                :show-borders="true" :show-column-lines="true" :show-row-lines="true" @cell-click="onCellClickGrdSearch" :onRowPrepared="onRowPreparedGrdSearch">
                <DxPaging :enabled="false" />
                <DxColumn data-field="PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>
								<DxColumn data-field="SLIP_NO" :caption="$t('grd1_slip_no')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
								<DxColumn data-field="OUT_DATE" :caption="$t('grd1_date')" 
                            data-type="date" format="yyyy-MM-dd"  :allow-editing="false" width="80" css-class="cell-align-center"/>
                 <DxColumn data-field="VEHICLE_NO" :caption="$t('grd1_vehicle')" 
                            dataType="string" :allow-editing="false" width="70" css-class="cell-align-left"/>
                <DxColumn data-field="PARTNER_NM" :caption="$t('grd1_partner')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="STATUS" :caption="$t('grd1_status')" 
                            dataType="string" :allow-editing="false" css-class="cell-align-center"/>
                <DxColumn data-field="STATUSCODE" :visible="false"
                            dataType="number" :allow-editing="false"/>
                <DxColumn data-field="M_REQ_PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>
                <DxColumn data-field="M_DELI_PK" :visible="false"
                            dataType="number" :allow-editing="false" css-class="cell-align-right"/>
								<DxSelection mode="single" show-check-boxes-mode="none" />
							</DxDataGrid>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="12" class="pa-1 pb-0">
              <v-btn style="font-size:8pt; width:100%; height:25px" rounded tile :color="dataColor.STT_TOTAL" @click="onClickButton('btnSearch')">
                <v-icon>mdi-information-outline</v-icon>{{$t('total')+" ("+this.dsGrdSearch.length+")"}}
              </v-btn>
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="6" class="pa-1 pb-0">
              <v-btn style="font-size:8pt; width:100%; height:25px" rounded tile :color="dataColor.STT_REQ" @click="onClickButton('REQUEST')">
                <v-icon>mdi-clipboard-text</v-icon>{{$t('request')+" ("+this.dsGrdSearch.filter(item=>item.STATUSCODE==0).length+")"}}
              </v-btn>
						</v-col>
            <v-col md="6" class="pa-1 pb-0">
              <v-btn style="font-size:8pt; width:100%; height:25px" rounded tile :color="dataColor.STT_SAVE"  @click="onClickButton('SAVED')">
                <v-icon>mdi-content-save</v-icon>{{$t('saved')+" ("+this.dsGrdSearch.filter(item=>item.STATUSCODE==1 || item.STATUSCODE==2).length+")"}}
              </v-btn>
						</v-col>
					</v-row>
          <v-row align="center" justify="space-between" no-gutters>
						<v-col md="6" class="pa-1 pb-01">
              <v-btn style="font-size:8pt; width:100%; height:25px" rounded tile :color="dataColor.STT_APPROVE"  @click="onClickButton('APPROVED')">
                <v-icon>mdi-checkbox-marked-circle-outline</v-icon>{{$t('approved')+" ("+this.dsGrdSearch.filter(item=>item.STATUSCODE==3).length+")"}}
              </v-btn>
						</v-col>
            <v-col md="6" class="pa-1 pb-0">
              <v-btn style="font-size:8pt; width:100%; height:25px" rounded tile :color="dataColor.STT_CANCEL"  @click="onClickButton('CANCEL')">
                <v-icon>mdi-close-circle-outline</v-icon>{{$t('cancel')+" ("+this.dsGrdSearch.filter(item=>item.STATUSCODE==4).length+")"}}
              </v-btn>
						</v-col>
					</v-row>
        </v-card>
      </v-col>
      <v-col :md="isShowLeft ? 8 : 12" class="pa-1">
        <v-card  class="pa-1" outlined tile>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="1" class="px-1 py-2" align="left">
              <v-btn icon tile color="success" @click="isShowLeft = !isShowLeft" :disabled="isPopup||isProcessing" >
                <v-icon>{{ isShowLeft == true ? 'mdi-menu-left' : 'mdi-menu-right' }} </v-icon>
              </v-btn>
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-text-field :label="$t('slip_no')" v-model="modelMaster.SLIP_NO" placeholder=" " readonly dense hide-details  />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <date-picker :inputValue="modelMaster.SLIP_DT" :label="$t('slip_date')" placeholder=" " @returnValue="modelMaster.SLIP_DT = $event"
                    :isDisabled="isPopup || (modelMaster.DATA_TYPE == 'REQUEST' ? false:true)"></date-picker>
						</v-col>
            <v-col class="px-1 py-2" md="2" align="center">
              <b style="color:red; " >{{modelMaster.STATUS}}</b>
            </v-col>
            <v-col md="4" style="text-align:right" class="px-1 py-2">
              <v-btn icon tile color="success" v-show="!isPopup" :disabled="isPopup ||(modelMaster.DATA_TYPE == 'REQUEST' ? false:isApproved)|| isProcessing" 
                  @click="onClickButton('btnApprove')" :title="$t('approve')">
                <v-icon>mdi-checkbox-marked-circle-outline</v-icon>
              </v-btn>
              <v-btn icon tile color="error" v-show="!isPopup" :disabled="isPopup ||(modelMaster.DATA_TYPE == 'REQUEST' ? true:!isApproved)|| isProcessing" 
                  @click="onClickButton('btnCancel')" :title="$t('cancel')">
                <v-icon>mdi-close-circle-outline</v-icon>
              </v-btn>
							<v-btn icon tile color="success" v-show="false" :disabled="isPopup || isProcessing" 
                  @click="onClickButton('btnAddNew')" :title="$t('btn_addnew')">
                <v-icon>mdi-plus-thick</v-icon>
							</v-btn>
							<v-btn icon  v-show="!isPopup" tile color="success" :disabled="isPopup || (modelMaster.DATA_TYPE == 'REQUEST' ? false:isApproved)||isProcessing" 
                  @click="onClickButton('btnSave')" :title="$t('btn_save')">
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
							<v-btn icon  v-show="!isPopup" tile color="error" :disabled="isPopup || (modelMaster.DATA_TYPE == 'REQUEST' ? false:isApproved)||isProcessing" 
                  @click="onClickButton('btnDelete')" :title="$t('btn_del')" >
                <v-icon>mdi-delete</v-icon>
              </v-btn>
              <v-btn icon v-show="false" tile color="#29B6F6" :disabled="isPopup || isProcessing" 
                  @click="onClickButton('btnSubmit')" :title="$t('btn_submit')" >
                <v-icon>mdi-check</v-icon>
              </v-btn>
              <v-btn icon tile color="success" v-show="false" :disabled="isPopup||(modelMaster.DATA_TYPE == 'REQUEST' ? true:false)" @click="onClickButton('btnPrint')" dark>
                <v-icon>mdi-file-excel</v-icon>
              </v-btn>
						</v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters v-show="this._hasValue(DAYS) ? true : false">
            <v-col md="2" class="px-1 py-2">
              <date-picker :inputValue="modelMaster.INPUT_DT" :label="$t('input_date')" @returnValue="modelMaster.INPUT_DT = $event" placeholder=" " 
                      :isDisabled="isPopup"></date-picker>
            </v-col>
            <v-col md="2"  class="px-1 py-2">
              <v-menu ref="menuInputHour" :close-on-content-click="false" :return-value.sync="modelMaster.INPUT_HOUR" 
                      transition="scale-transition" offset-y max-width="290px" min-width="290px">
                <template v-slot:activator="{ on, attrs }">
                  <v-text-field v-model="modelMaster.INPUT_HOUR" :label="$t('input_hour')" :disabled="isPopup"
                                readonly hide-details dense v-bind="attrs" v-on="on" ></v-text-field>
                </template>
                <v-time-picker v-model="modelMaster.INPUT_HOUR" full-width :disabled="isPopup"  @click:minute="$refs.menuInputHour.save(modelMaster.INPUT_HOUR)" ></v-time-picker>
              </v-menu>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field v-model="FROM_HOUR" :label="$t('from_hour')" readonly hide-details dense />
            </v-col>
            <v-col md="2" class="px-1 py-2">
             <v-text-field v-model="TO_HOUR" :label="$t('to_hour')" readonly hide-details dense />
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-text-field v-model="DAYS" :label="$t('days')" dense hide-details readonly/>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="3" class="px-1 py-2">
              <v-text-field v-model="modelMaster.REF_NO" :label="$t('ref_no')" placeholder=" " readonly clearable dense hide-details  />
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-select v-model="modelMaster.SLIP_TYPE" :label="$t('slip_type')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstSlipType" 
                            placeholder=" " :disabled="isPopup||(modelMaster.DATA_TYPE == 'REQUEST' ? true:false)" dense cache-items hide-details />
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-text-field :label="$t('vehicle_no')" v-model="modelMaster.VEHICLE_NO" 
                  placeholder=" " clearable dense hide-details  />
            </v-col>
            <v-col md="3" class="px-1 py-2">
              <v-text-field v-model="modelMaster.CHARGER_NM" :label="$t('charger_nm')" placeholder=" " readonly dense hide-details  />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="5" class="px-1 py-2">
              <v-text-field :label="$t('deli_to')" v-model="modelMaster.PARTNER_NM" @dblclick="onClickLabel('DELI_TO')"
                    placeholder=" "  readonly clearable dense hide-details  />
            </v-col>
            <v-col md="4" class="pa-1">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="1" class="pa-0" align="right">
                  <v-btn icon tile color="success" @click="onClickLabel('DELI_LOC')" dark>
                    <v-icon>mdi-information-outline</v-icon>
                  </v-btn>
                </v-col>
                <v-col md="11" class="px-1 py-2" align="left">
                  <v-text-field :label="$t('deli_loc')" v-model="modelMaster.DELI_LOC_NM" @dblclick="onClickLabel('DELI_LOC')" 
                    placeholder=" " readonly  dense hide-details  />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="3" class="pa-1">
              <v-select :label="$t('dest_port')" v-model="modelMaster.DEST_PORT" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstDestPort" 
                    placeholder=" " @dblclick="onClickLabel('DEST_PORT')" :disabled="isPopup" dense cache-items hide-details />
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="10" class="px-1 py-2">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="2" class="px-1 py-2">
                  <v-text-field :label="$t('item_amt')" v-model="modelMaster.TOTAL_AMT" type="number" placeholder=" " readonly dense hide-details  />
                </v-col>
                <v-col md="2" class="px-1 py-2">
                  <v-text-field :label="$t('tax_amt')" v-model="modelMaster.TAX_AMT" type="number" placeholder=" " readonly dense hide-details  />
                </v-col>
                <v-col md="2" class="px-1 py-2">
                  <v-select v-model="modelMaster.CCY" :label="$t('ccy_ex_rate')" item-value="CODEKEY" item-text="CODEDESC" :items="dataList.lstCCY" 
                              placeholder=" "   :disabled="isPopup" dense cache-items hide-details />
                </v-col>
                <v-col md="2" class="px-1 py-2">
                  <v-text-field :label="$t('ex_rate')" v-model="modelMaster.EX_RATE" type="number" placeholder=" " :disabled="isPopup" dense hide-details  />
                </v-col>
                <v-col md="2" class="px-1 py-2">
                  <v-text-field :label="$t('total_amt')" v-model="modelMaster.TOTAL_AMT" type="number" placeholder=" " readonly dense hide-details  />
                </v-col>
                <v-col md="2" class="px-1 py-2">
                  <date-picker :inputValue="modelMaster.ETD" @returnValue="modelMaster.ETD = $event"  :label="$t('etd')" :isDisabled="isPopup" />
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="2" class="px-1 py-2">
                  <v-text-field :label="$t('booking_no')" v-model="modelMaster.BOOKING_NO" placeholder=" " :disabled="isPopup" clearable dense hide-details  />
                </v-col>
                <v-col md="2" class="px-1 py-2">
                  <v-text-field :label="$t('cont_no')" v-model="modelMaster.CONT_NO" placeholder=" " :disabled="isPopup" clearable dense hide-details  />
                </v-col>
                <v-col md="2" class="px-1 py-2">
                  <v-text-field :label="$t('seal_no')" v-model="modelMaster.SEAL_NO" placeholder=" " :disabled="isPopup" clearable dense hide-details  />
                </v-col>
                <v-col md="2" class="px-1 py-2">
                  <v-text-field :label="$t('closing_time')" v-model="modelMaster.CLOSING_TIME" placeholder=" " :disabled="isPopup" clearable dense hide-details  />
                </v-col>
                <v-col md="2" class="px-1 py-2">
                  <v-text-field :label="$t('vessel_name')" v-model="modelMaster.VESSEL_NAME" placeholder=" " :disabled="isPopup" clearable dense hide-details  />
                </v-col>
                <v-col md="2" class="px-1 py-2">
                  <date-picker :inputValue="modelMaster.ETA" @returnValue="modelMaster.ETA = $event"  :label="$t('eta')" :isDisabled="isPopup" />
                </v-col>
              </v-row>
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="6" class="px-1 py-2">
                  <v-text-field :label="$t('ref_slip_no')" v-model="modelMaster.REF_SLIP_NO" placeholder=" " readonly dense hide-details />
                </v-col>
                <v-col md="6" class="px-1 py-2">
                  <v-select v-model="modelMaster.OUT_WH_PK" :label="$t('warehouse')" :items="dataList.lstWH" item-value="CODEKEY" item-text="CODEDESC" 
                          placeholder=" "  dense hide-details />
                </v-col>
              </v-row>
            </v-col>
            <v-col md="2" class="px-1 py-2">
              <v-row align="center" justify="space-between" no-gutters>
                <v-col md="12" class="px-1 py-2">
                  <v-textarea v-model="modelMaster.DESCRIPTION" :label="$t('description')" rows="4" placeholder=" " :disabled="isPopup" clearable dense hide-details  />
                </v-col>
              </v-row>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="1" class="px-1 py-0">
              <v-btn v-show="gw_btnShowAllCol.visibled" :disabled="gw_btnShowAllCol.disabled" icon tile color="success" :title="$t('btn_show_all_column')"
                   @click="onClickButton('btnShowAllCol')">
								<v-icon>{{ gw_btnShowAllCol.value ? 'mdi-eye' : 'mdi-eye-off' }} </v-icon>
							</v-btn>
            </v-col>
            <v-col md="1" class="px-1 py-0">

            </v-col>
            <v-col md="2" class="px-1 py-0">
              <b style="color:red">{{dsGrdDetail.length+" "+$t('record')}}</b>
            </v-col>
            <v-col md="2" class="px-1 py-0">
              <b style="color:red">{{$t('total_out_qty')+": "+ (this.dsGrdDetail.length>0 ? this.dsGrdDetail.map(item => item.OUT_QTY).reduce((prev, next) => prev + next) : 0)}}</b>
            </v-col>
            <v-col md="2" class="px-1 py-0">
              
            </v-col>
            <v-col md="4" class="px-1 py-0" align="right">
              <v-btn icon v-show="isPopup ? false : gw_btnSaveDetail.visibled" :disabled="(modelMaster.DATA_TYPE == 'REQUEST' ? false:isApproved)||isProcessing" 
                    tile color="success" @click="onClickButton('btnSaveDetail')" :tite="$t('btn_save')">
								<v-icon>mdi-content-save</v-icon>
							</v-btn>
              <v-btn icon v-show="isPopup ? false : gw_btnDeleteDetail.visibled" :disabled="(modelMaster.DATA_TYPE == 'REQUEST' ? false:isApproved)||isProcessing" 
                    tile color="error" @click="onClickButton('btnDeleteDetail')" :tite="$t('btn_del')">
                <v-icon>mdi-delete</v-icon>
              </v-btn>
            </v-col>
          </v-row>
          <v-row align="center" justify="space-between" no-gutters>
            <v-col md="12" >
              <DxDataGrid column-resizing-mode="widget" ref="refGrdDetail"
                :allow-column-resizing="true" :column-auto-width="$vuetify.breakpoint.smAndDown" :data-source="dsGrdDetail" 
                :height="heightGrdDetail" :no-data-text="$t('no_data', 'common')"
                :row-alternation-enabled="true" :show-borders="true" :show-column-lines="true" :show-row-lines="true" :onCellDblClick="onCellDblClickGrd2"
                @init-new-row="initNewRow" @row-inserted="rowInserted" @row-updated="checkUpdated" :onCellPrepared="onCellPrepared">
                <DxPaging :enabled="false"/>

								<DxColumn data-field="SEQ_NUM"  :caption="$t('grd2_seq')" 
                            dataType="string" :allow-editing="true" width="60" css-class="cell-align-center"/>
								<DxColumn data-field="REF_NO" :caption="$t('grd2_ref_no')" 
                            dataType="string" :allow-editing="true" width="120" css-class="cell-align-left"/>
								<DxColumn data-field="ITEM_CODE" :caption="$t('grd2_item_cd')"
                            dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="ITEM_NAME" :caption="$t('grd2_item_nm')"
                            dataType="string" :allow-editing="false" width="150" css-class="cell-align-left"/>
                <DxColumn data-field="UOM" :caption="$t('grd2_uom')" 
                            dataType="string" :allow-editing="false" width="60" css-class="cell-align-left"/>
                
                <DxColumn data-field="REQ_QTY" :caption="$t('grd2_req_qty')"
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                            
                <DxColumn data-field="BOOKING_QTY" :caption="$t('grd2_booking_qty')" :visible="modelMaster.DATA_TYPE == 'REQUEST' ? true : false"
                            dataType="number" format="###,###,###" :allow-editing="true" width="80" css-class="cell-align-right"/>
                            
                <DxColumn data-field="SHORTAGE" :caption="$t('grd2_shortage')" :visible="modelMaster.DATA_TYPE == 'REQUEST' ? true : false"
                            dataType="number" format="###,###,###" :allow-editing="true" width="80" css-class="cell-align-right"/>

                <DxColumn data-field="OUT_QTY" :caption="$t('grd2_out_qty')" 
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="OUTED_QTY" :caption="$t('grd2_outed_qty')" :visible="modelMaster.DATA_TYPE == 'REQUEST' ? true : false"
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="UNIT_PRICE" :caption="$t('grd2_unit_price')"
                            dataType="number" format="###,###,###.###" :allow-editing="false" width="90" css-class="cell-align-right"/>
                <DxColumn data-field="ITEM_AMOUNT" :caption="$t('grd2_item_amt')"
                            dataType="number" format="###,###,###" :allow-editing="false" width="90" css-class="cell-align-right"/>
                
                <DxColumn data-field="DISCOUNT_RATE_1" :caption="$t('grd2_dc_rate_1')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="DISCOUNT_AMT_1" :caption="$t('grd2_dc_amt_1')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###" :allow-editing="false" width="90" css-class="cell-align-right"/>
                <DxColumn data-field="DISCOUNT_RATE_2" :caption="$t('grd2_dc_rate_2')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="DISCOUNT_AMT_2" :caption="$t('grd2_dc_amt_2')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###" :allow-editing="false" width="90" css-class="cell-align-right"/>
                <DxColumn data-field="DISCOUNT_RATE_3" :caption="$t('grd2_dc_rate_3')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="DISCOUNT_AMT_3" :caption="$t('grd2_dc_amt_3')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###" :allow-editing="false" width="90" css-class="cell-align-right"/>
                <DxColumn data-field="DISCOUNT_RATE_4" :caption="$t('grd2_dc_rate_4')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="DISCOUNT_AMT_4" :caption="$t('grd2_dc_amt_4')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###" :allow-editing="false" width="90" css-class="cell-align-right"/>
                <DxColumn data-field="DISCOUNT_AMT_TT" :caption="$t('grd2_dc_amt_tt')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###" :allow-editing="false" width="90" css-class="cell-align-right"/>

                <DxColumn data-field="VAT_RATE" :caption="$t('grd2_vat_rate')" :visible="gw_btnShowAllCol.value"
                            dataType="number" format="###,###,###" :allow-editing="false" width="80" css-class="cell-align-right"/>
                <DxColumn data-field="VAT_AMOUNT" :caption="$t('grd2_vat_amt')"
                            dataType="number" format="###,###,###" :allow-editing="false" width="90" css-class="cell-align-right"/>
                <DxColumn data-field="TOTAL_AMOUNT" :caption="$t('grd2_total_amt')"
                            dataType="number" format="###,###,###" :allow-editing="false" width="90" css-class="cell-align-right"/>
                <DxColumn data-field="LOT_NO" :caption="$t('grd2_lot_no')" :visible="gw_btnShowAllCol.value"
                            dataType="string" :allow-editing="false" width="100" css-class="cell-align-left"/>
                <DxColumn data-field="PO_NO" :caption="$t('grd2_po_no')" :visible="gw_btnShowAllCol.value"
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="WAREHOUSE" :caption="$t('grd2_wh')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="LOC_NAME" :caption="$t('grd2_whloc')" 
                            dataType="string" :allow-editing="false" width="120" css-class="cell-align-left"/>
                <DxColumn data-field="ACC_GET_YN" :caption="$t('grd2_acc_get_yn')" :visible="modelMaster.DATA_TYPE == 'REQUEST' ? false : true"
                            dataType="string" :allow-editing="false" width="80" css-class="cell-align-center"/>
                <DxColumn data-field="DESCRIPTION" :caption="$t('grd2_description')" 
                            dataType="string" :allow-editing="true" css-class="cell-align-left"/>
                <DxColumn data-field="MASTER_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="TLG_SA_SALEORDER_D_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="REQ_D_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="TABLE_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="TABLE_NAME" :allow-editing="false" :visible="false" />
                <DxColumn data-field="TLG_CO_SALEORDER_D_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="REQ_SLIP" :allow-editing="false" :visible="false" />
                <DxColumn data-field="DETAIL_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="WAREHOUSE_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="LOC_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="ITEM_PK" :allow-editing="false" :visible="false" />
                <DxColumn data-field="DATA_TYPE" :allow-editing="false" :visible="false" />
								<DxEditing mode="cell" :allow-updating="!isPopup" startEditAction="dblClick" />
								<DxSelection mode="multiple" show-check-boxes-mode="none" />
                <DxKeyboardNavigation :edit-on-key-press="true" />
							</DxDataGrid>
            </v-col>
          </v-row>
        </v-card>
      </v-col>
    </v-row>
    <warehouse-location-dialog ref="refWHLoc" @callBackData="callBackLocation"></warehouse-location-dialog>
    <warehouse-dialog ref="refWarehouse" @callBackData="callBackWarehouse"></warehouse-dialog>
    <partner-dialog ref="refPartnerDialog" @callBackData="callBackPartner"></partner-dialog>
    <logistic-code-dialog ref="refLogisticCode"  @callBackData="callBackLogisticCode"></logistic-code-dialog>
    <confirm-dialog ref="confirmDialog" @onConfirm="onClickButton('btnAgreeCF')"></confirm-dialog>
    <confirm-dialog ref="refApproveDialog" :dialogInfo="[$t('do_you_want_approve')]" @onConfirm="onConfirm('APPROVE')"></confirm-dialog>
    <confirm-dialog ref="refCancelDialog" :dialogInfo="[$t('do_you_want_cancel'),'warning']" @onConfirm="onConfirm('CANCEL')"></confirm-dialog>
		<alert-dialog ref="alertDialog"></alert-dialog>
  </v-container>
</template>

<script>
import CellGridTextField from '@/components/table/CellGridTextField'
import CellGridSelect from '@/components/table/CellGridSelect'
import CellGridCheckbox from '@/components/table/CellGridCheckbox'
import CellGridDatePicker from '@/components/table/CellGridDatePicker'
import ConfirmDialog from '@/components/dialog/ConfirmDialog'
import AlertDialog from '@/components/dialog/AlertDialog'
import WarehouseDialog from '@/components/dialog/WarehouseDialog'
import WarehouseLocationDialog from '@/components/dialog/WarehouseLocationDialog'
import PartnerDialog from '@/components/dialog/PartnerDialog'
import DatePicker from '@/components/control/DatePicker';
export default {
  layout: 'default',
  middleware: 'user',
  components: { CellGridTextField, CellGridSelect, CellGridCheckbox, CellGridDatePicker, 
                ConfirmDialog, AlertDialog, WarehouseDialog,
                WarehouseLocationDialog, PartnerDialog,
                'date-picker': DatePicker,},
  data: () => ({
    dataList: { lstCompany: [], lstWH: [], lstSlipType: [], lstStatus: [], lstCCY: [], lstRtnType: [], lstDataType: []},

    modelSearch : {FROM_DT: "", TO_DT: "", COMPANY: "", WH_PK: "", ITEM: "", SLIP_NO: "", v_user_yn: true, STATUS: "", DATA_TYPE: ""},

    modelMaster: {ACTION:"", PK: "", SLIP_NO: "", SLIP_DT: "", INPUT_DT: "", INPUT_HOUR: "", STATUS: "", REF_NO: "", CHARGER_PK: "", CHARGER_NM: "", 
                  END_USER_PK: "", END_USER_NM: "", CUST_PK: "", PARTNER_NM: "", DELI_LOC_PK: "", DELI_LOC_NM: "", ITEM_AMOUNT: 0, TAX_AMT: 0,
                  TOTAL_AMT: 0, CCY: "", EX_RATE: 1, DESCRIPTION: "", SLIP_TYPE: "", OUT_WH_PK: "", BOOKING_NO: "",
                  CONT_NO: "", SEAL_NO: "", CLOSING_TIME: "", VESSEL_NAME: "", DEST_PORT: "", ETD: "", ETA: "", TCO_COMPANY_PK: "",
                  VEHICLE_NO: "", DATA_TYPE: "", REF_SLIP_NO: ""},

    FROM_HOUR: "",
    TO_HOUR: "",
    DAYS: "",

    isAutoCal: true,
    isShowLeft: true,
    isPopup: false,
    isApproved: false,
    refSlipNo: "Ref Slip No",
    dsGrdSearch: [],

    dsGrdDetail: [],

    dataColor: { STT_TOTAL: "#C8E6C9", STT_REQ: "#FFFFFF", STT_SAVE: "#F0F4C3", STT_APPROVE: "#81D4FA", STT_CANCEL: "#CFD8DC"},
    viewStatus: "",

    visibleDetail: {REQ_ITEM_CD: false, REQ_ITEM_NM: false, REQ_QTY: false, REQ_UOM: false, UNIT_PRICE: false, ITEM_AMT: false, VAT_RATE: false, VAT_AMT: false, TOTAL_AMT: false,
                    DC_RATE_1: false, DC_RATE_2: false, DC_RATE_3: false, DC_RATE_4: false, 
                    DC_AMT_1: false, DC_AMT_2: false, DC_AMT_3: false, DC_AMT_4: false, DC_AMT_TT: false},

    objClick: "",

    gw_btnSubmit: { disabled: false, visibled: false},
    gw_btnSave: { disabled: false, visibled: true},
    gw_btnDelete: { disabled: false, visibled: false},
    gw_btnDeleteDetail: { disabled: false, visibled: true},
    gw_btnSaveDetail: { disabled: false, visibled: true},
    gw_btnShowAllCol: {disabled: false, visibled: true, value: false},
    cellDblClickGrdDetail: {},
    
  }),
  created() {
    /*TODO: */
  },
  watch: {
    
  },
  mounted(){
    /*TODO: */
    let today = new Date();
    this.modelMaster.CHARGER_PK = this.user.THR_ABEMP_PK;
    this.modelMaster.CHARGER_NM = this.user.USER_NAME;
    this.modelMaster.SLIP_DT = this._CurrentDate('-');
    this.modelMaster.INPUT_DT = this._CurrentDate('-');
    this.modelMaster.INPUT_HOUR = (today.getHours() <10 ? "0"+today.getHours() : today.getHours() )+":" 
                                  +(today.getMinutes()<10? "0"+today.getMinutes(): today.getMinutes());
    this.modelMaster.ETD = this._CurrentDate('-');
    this.modelMaster.ETA = this._CurrentDate('-');
    this.modelMaster.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
    
    this.LG_LST_5010020( ["COMPANY","",this.user.PK]);
    this.LG_LST_5010020( ["CCY",this.modelSearch.COMPANY,this.user.PK]);
    this.LG_LST_5010020( ["SLIP_TYPE",this.modelSearch.COMPANY,this.user.PK]);
    this.LG_LST_5010020( ["DEST_PORT",this.modelSearch.COMPANY,this.user.PK]);
    this.LG_LST_5010020( ["LGIN0310",this.modelSearch.COMPANY,this.user.PK]);

    this.dataList.lstStatus.push({CODEKEY: "1", CODEDESC: this.$t("save")});
    this.dataList.lstStatus.push({CODEKEY: "2", CODEDESC: this.$t("approved")});
    this.dataList.lstStatus.push({CODEKEY: "3", CODEDESC: this.$t("cancel")});
    this.dataList.lstStatus.push({CODEKEY: "", CODEDESC: this.$t("option_all")});
    this.modelSearch.STATUS = "";

    this.dataList.lstDataType.push({CODEKEY: "1", CODEDESC: this.$t("request")});
    this.dataList.lstDataType.push({CODEKEY: "2", CODEDESC: this.$t("delivery")});
    this.dataList.lstDataType.push({CODEKEY: "", CODEDESC: this.$t("option_all")});
    this.modelSearch.DATA_TYPE = "2";
  },
  computed: {
    user() { return this.$store.getters["auth/user"] },
    heightGrdSearch() { return this.windowHeight-380 },
    heightGrdDetail() { return this.windowHeight-495 },
	},
  methods: {
    resetInputData(){
      this.modelMaster= {ACTION: "", PK: "", SLIP_NO: "", SLIP_DT: "", REF_NO: "", 
                  CHARGER_NM:this.user.USER_NAME, PL_PK: "", DESCRIPTION: "", TCO_COMPANY_PK: "",
                  DELI_WH_PK: "", TOTAL_AMT: 0, CCY: "", EX_RATE: 1, STATUS: "", PARTNER_NM: "", TCO_BUSPARTNER_PK: "",
                  CHARGER_PK: this.user.THR_ABEMP_PK};


      let today = new Date();
      this.modelMaster.SLIP_DT = this._CurrentDate('-');
      this.modelMaster.INPUT_DT = this._CurrentDate('-');
      this.modelMaster.INPUT_HOUR = (today.getHours() <10 ? "0"+today.getHours() : today.getHours() )+":" 
                                    +(today.getMinutes()<10? "0"+today.getMinutes(): today.getMinutes());
      this.modelMaster.ETD = this._CurrentDate('-');
      this.modelMaster.ETA = this._CurrentDate('-');
      this.modelMaster.SLIP_TYPE = this.dataList.lstSlipType.length>0 ? this.dataList.lstSlipType[0].CODEKEY : "";
      this.modelMaster.CCY = this.dataList.lstCCY.length>0 ? this.dataList.lstCCY[0].CODEKEY : "";
      this.modelMaster.TCO_COMPANY_PK = this.user.TCO_COMPANY_PK;
      this.dsGrdDetail = [];

      this.gw_btnSubmit.visibled = false;
      this.gw_btnSave.visibled = true;
      this.gw_btnDelete.visibled = true;
      this.gw_btnSaveDetail.visibled = true;
      this.gw_btnDeleteDetail.visibled = true;

      this.isApproved = false;
		},
    onClickButton(obj){
      switch(obj){
        case 'btnSearch':
          this.dsGrdSearch = [],
          this.$refs.refGrdSearch.instance.deselectAll();
          this.viewStatus = "";
          this.DSO_GRD_5010021('select');
          break;
        case 'REQUEST':
          this.viewStatus = 0;
          this.$refs.refGrdSearch.instance.refresh();
          break;
        case 'SAVED':
          this.viewStatus = 1;
          this.$refs.refGrdSearch.instance.refresh();
          break;
        case 'APPROVED':
          this.viewStatus = 3;
          this.$refs.refGrdSearch.instance.refresh();
          break;
        case 'CANCEL':
          this.viewStatus = 4;
          this.$refs.refGrdSearch.instance.refresh();
          break;
        case 'btnAddNew':
          this.resetInputData();
          this.modelMaster.ACTION = "INSERT";
          break;
        case 'btnSave':
          if(this.onValidate()){
            this.objClick = 'btnSave';
            this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          }
          
          break;
        case 'btnDelete':
          this.objClick = "btnDelete";
					this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;
        case 'btnSubmit':
          this.objClick = "btnSubmit";
					this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_submit"));
          break;
        case 'btnPrint':
          this.objClick = 'btnPrint';
          break;
        case 'btnDeleteDetail':
          this.objClick = 'btnDeleteDetail';
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_delete"),"warning");
          break;
        case 'btnSaveDetail':
          this.objClick = 'btnSaveDetail';
          this.$refs.confirmDialog.showConfirm(this.$t("do_you_want_save"));
          break;
        case 'btnAgreeCF':
          if(this.objClick=="btnSave"){
            if(this.modelMaster.PK == ""){
              this.modelMaster.ACTION = "INSERT";
              this.modelMaster._rowstatus = "INSERT";
            
						}else{
              this.modelMaster.ACTION = "UPDATE";
              this.modelMaster._rowstatus = "UPDATE";
            }            
            this.DSO_LG_5010021_1("update");
          }
          else if(this.objClick == "btnDelete"){
            this.modelMaster.ACTION = "DELETE";
            this.modelMaster._rowstatus = "DELETE";
            this.DSO_LG_5010021_1('update');
          }
          else if(this.objClick=="btnSaveDetail"){
            if(this.modelMaster.PK == ""){
              this.objClick = "btnSave";
              this.onClickButton('btnAgreeCF');
            }else{
              this.DSO_LG_5010021_2();
            }
          }
          else if(this.objClick == "btnSubmit"){
            //this.LG_PRO_5010021('update');
          }
          else if(this.objClick =="btnDeleteDetail"){
            let arrRowSelected =  this.$refs.refGrdDetail.instance.getSelectedRowsData();
            let isUpdate = false;
            for(let i = 0; i < arrRowSelected.length; i++){
              if(this._hasValue(arrRowSelected[i].PK)){
                let arrIdx = this.dsGrdDetail.findIndex(e => e.PK == arrRowSelected[i].PK);
                this.dsGrdDetail[arrIdx]._rowstatus = 'DELETE';
                isUpdate = true;
              }else{
                let arrIdx = this.dsGrdDetail.findIndex(e => e.RowID == arrRowSelected[i].RowID);
                this.dsGrdDetail.splice(arrIdx,1);
              }
            }
            if(isUpdate){
              this.DSO_LG_5010021_2();
            }
          }
          break;
          case 'btnShowAllCol':
              this.gw_btnShowAllCol.value = !this.gw_btnShowAllCol.value;
            break;
          case 'btnApprove':
            this.$refs.refApproveDialog.dialogIsShow = true;
            break;
          case 'btnCancel':
            this.$refs.refCancelDialog.dialogIsShow = true;
            break;
      }
    },
    onClickLabel(obj){
      if(this.isPopup) return;

      switch(obj){
        case 'DELI_TO':
          this.objClick = "DELI_TO";
          this.$refs.refPartnerDialog.dialogIsShow = true;
          break;
        case 'SLIP_TYPE':
          this.objClick = "SLIP_TYPE";
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGIN0308";
          break;
        case 'DELI_WH_PK':
          this.objClick = "DELI_WH_PK";
          this.$refs.refWarehouse.dialogIsShow = true;
          this.objClick = 'DELI_WH_PK';
        break;
        case 'DEST_PORT':
          this.objClick = "DEST_PORT";
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "IEBS0021";
          break;
        case 'GD_TYPE':
          this.objClick = "GD_TYPE";
          this.$refs.refLogisticCode.dialogIsShow = true;
          this.$refs.refLogisticCode.gw_GroupCode.value= "LGSA0720";
          break;
        case 'DELI_LOC':
          this.showNotification("warning", "Information", "Popup not yet finish!");
        break;
        case 'END_USER':
          this.objClick = "END_USER";
          this.$refs.refPartnerDialog.dialogIsShow = true;
          break;
      }
    },
    onChangeField(obj){
      switch(obj){
        case 'lstCompanySearch':
          this.LG_LST_5010020( ["WAREHOUSE",this.modelSearch.COMPANY,this.user.PK]);
          break;
      }
    },
    onConfirm(obj){
      switch(obj){
        case 'APPROVE':
          this.LG_PRO_5010021('APPROVE');
          break;
        case 'CANCEL':
          this.LG_PRO_5010021('CANCEL');
          break;
      }
    },
    onRowPreparedGrdSearch(e) {
      if (e.rowType == "data") {
        var isDisplay = true;
        if(e.data.STATUSCODE == 0){
          e.rowElement.style.backgroundColor = this.dataColor.STT_REQ;
          isDisplay = (this.viewStatus == 0 ? true : false);
        }else if(e.data.STATUSCODE == 1 || e.data.STATUSCODE == 2){
          e.rowElement.style.backgroundColor = this.dataColor.STT_SAVE;
          isDisplay = (this.viewStatus == 1 ? true : false);
        }else if(e.data.STATUSCODE == 3){
          e.rowElement.style.backgroundColor = this.dataColor.STT_APPROVE;
          isDisplay = (this.viewStatus == 3 ? true : false);
        }else if(e.data.STATUSCODE == 4){
          e.rowElement.style.backgroundColor = this.dataColor.STT_CANCEL;
          isDisplay = (this.viewStatus == 4 ? true : false);
        }

        if(this.viewStatus === ""){
          e.rowElement.style.display = "";
        }else{
          e.rowElement.style.display = (isDisplay ? "" : "none");
        }
      }
    },
    onCellClickGrdSearch(_event){
      if(_event.data){
        if(this._hasValue(_event.data.M_REQ_PK)){
          this.refSlipNo = this.$t('deivery_no');
          this.modelMaster.PK = _event.data.M_REQ_PK;
          this.modelMaster.DATA_TYPE = 'REQUEST';
        }else{
          this.refSlipNo = this.$t('request_no');
          this.modelMaster.PK = _event.data.M_DELI_PK;
          this.modelMaster.DATA_TYPE = 'DELIVERY';
        }
        //this.isApproved = _event.data.STATUSCODE == 3 ? true : false;
        this.DSO_LG_5010021_1('select');
        this.DSO_LG_5010021_2("select");
      }
    },
    onCellDblClickGrd2(_event){
      switch(_event.column.dataField){
        case 'DELI_WH': 
          this.$refs.refWarehouse.dialogIsShow = true;
          this.objClick = 'GrdDetail_Cell_DELI_WH';
          this.cellDblClickGrdDetail = _event;
          break;
        case 'WHLOC_NM':
          this.$refs.refWHLoc.dialogIsShow = true;
          this.$refs.refWHLoc.gw_WarehousePK.value = this._hasValue(_event.data.DELI_WH_PK) ? _event.data.DELI_WH_PK : this.modelMaster.DELI_WH_PK;
          this.objClick = 'GrdDetail_Cell_WHLOC';
          this.cellDblClickGrdDetail = _event;
          break;
        case 'ITEM_CD':

          break;
        case 'ITEM_NM':

          break;
      }
    },
    onCellPrepared(e) {
      if(!this.isPopup){
        if (e.rowType == "data" && e.column.dataField == "RETURN_QTY") {
          let colorEnableEdit = this.modelMaster.STATUS == "APPROVED" ? "" : "#E6EE9C";
          //this.$refs.refGrdDetail.instance.getCellElement(e.rowIndex,"EX_QTY").style.backgroundColor = colorEnableEdit;
          e.cellElement.style.backgroundColor = colorEnableEdit;
        }
      }
    },
    callBackPartner(objData){
      if(objData){
        switch(this.objClick){
          case 'END_USER':
            this.modelMaster.END_USER_NM = objData.PARTNER_ID+" * "+objData.PARTNER_NAME;
            this.modelMaster.END_USER_PK = objData.PK;
            break;
          case 'DELI_TO':
            this.modelMaster.PARTNER_NM = objData.PARTNER_ID+" * "+objData.PARTNER_NAME;
            this.modelMaster.CUST_PK = objData.PK;
            break;
        }
        
      }
    },
    callBackWarehouse(objData){
      if(objData){
        switch(this.objClick){
          case 'GrdDetail_Cell_DELI_WH':
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"DELI_WH_PK", objData.PK);
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"DELI_WH", (objData.WH_ID+" - "+objData.WH_NAME));
            this.$refs.refGrdDetail.instance.saveEditData();
            break;
        }
      }
    },
    callBackLogisticCode(objData){
      
    },
    callBackLocation(objData){
      if(objData){
        switch(this.objClick){
          case 'GrdDetail_Cell_WHLOC':
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"TLG_IN_WHLOC_PK", objData.TLG_IN_WHLOC_PK);
            this.$refs.refGrdDetail.instance.cellValue(this.cellDblClickGrdDetail.rowIndex,"WHLOC_NM", objData.LOC_NAME);
            this.$refs.refGrdDetail.instance.saveEditData();
            break;
        }
      }
    },
    onValidate(){
      if(!this._hasValue(this.modelMaster.CUST_PK)){
        this.$refs.alertDialog.showAlert("error", "Error Occurs", this.$t('msg_please_input_customer'));
        return false;
      }
      return true;
    },
    initNewRow(e) {
      e.data._rowstatus = "INSERT";
    },

    rowInserted(e) {
      this.dsGrdDetail.unshift(e.data);
      this.dsGrdDetail.pop();
    },

    checkUpdated(e) {
      
      if (!e.cancel) {
        if (e.data._rowstatus !== "INSERT") {
          e.data._rowstatus = "UPDATE";
        }
      }
    },
    /*NOTE: */
    async DSO_LG_5010021_2(action = 'update') {
      
      //const dataIsModified = this.dsGrdDetail.some(x => x._rowstatus !== "")
      this.$refs.refGrdDetail.instance.saveEditData();
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5010021_2',
        updpro: 'LG_UPD_5010021_2',
        para: [ this.modelMaster.PK, this.modelMaster.DATA_TYPE ],
        elname: [ '_rowstatus', 'SEQ_NUM', 'REF_NO', 'ITEM_CODE', 'ITEM_NAME', 'UOM', 'REQ_QTY', 'BOOKING_QTY', 'SHORTAGE', 'OUT_QTY', 'OUTED_QTY', 'UNIT_PRICE', 
                  'ITEM_AMOUNT', 'DISCOUNT_RATE_1', 'DISCOUNT_AMT_1', 'DISCOUNT_RATE_2', 'DISCOUNT_AMT_2', 'DISCOUNT_RATE_3', 'DISCOUNT_AMT_3', 'DISCOUNT_RATE_4', 
                  'DISCOUNT_AMT_4', 'DISCOUNT_AMT_TT', 'VAT_RATE', 'VAT_AMOUNT', 'TOTAL_AMOUNT', 
                  'LOT_NO', 'PO_NO',  'WAREHOUSE', 'LOC_NAME', 'ACC_GET_YN', 'DESCRIPTION', 'MASTER_PK', 'TLG_SA_SALEORDER_D_PK', 'REQ_D_PK', 
                  'TABLE_PK', 'TABLE_NAME', 'TLG_CO_SALEORDER_D_PK', 'REQ_SLIP', 'DETAIL_PK', 'WAREHOUSE_PK', 'LOC_PK', 'ITEM_PK', 'DATA_TYPE'],
        data: this.dsGrdDetail
      }
      let row = await this._dsoCall(dso, action, false);
      
      if (row) {
        this.dsGrdDetail = row;
        //this.$refs.refGrdDetail.instance.clearSelection();
      }
    },
    async DSO_LG_5010021_1(action= "update"){          
      const dso = {
        type: "control",
        selpro: "LG_SEL_5010021_1",
        updpro: "LG_UPD_5010021_1",
        para: [this.modelMaster.PK, this.modelMaster.DATA_TYPE],
        para1: [this.modelMaster.PK, this.modelMaster.DATA_TYPE],        
        elname: ["_rowstatus", "PK", "DATA_TYPE", "SLIP_DT", "INPUT_DT",  "INPUT_HOUR", "REF_NO", "CHARGER_PK", 
                "CUST_PK", "DELI_LOC_PK", "ITEM_AMOUNT", "TAX_AMT", "TOTAL_AMT", "CCY", "EX_RATE", "DESCRIPTION", 
                "SLIP_TYPE", "OUT_WH_PK", "BOOKING_NO", "CONT_NO", "SEAL_NO", "CLOSING_TIME",
                "VESSEL_NAME", "DEST_PORT", "ETD", "ETA", "TCO_COMPANY_PK", "VEHICLE_NO"],
        data: this.modelMaster
      };
      let row = await this._dsoCall(dso, action, false);
     
      if (row) {           

        if(this.modelMaster._rowstatus == "DELETE"){
          this.resetInputData();
        }else{
          this.modelMaster = { ...row }; 
          this.isApproved = this.modelMaster.STATUS == "APPROVED" ? true : false;        
          if(action == 'update'){
            for(let i = 0; i < this.dsGrdDetail.length; i++){
              this.dsGrdDetail[i].MASTER_PK = this.modelMaster.PK;
            }
            this.DSO_LG_5010021_2();
          }
        }
      }
    },
    /*NOTE: */
		async DSO_GRD_5010021() {
      const dso = {
        type: 'grid',
        selpro: 'LG_SEL_5010021',
        para: [this.modelSearch.FROM_DT, this.modelSearch.TO_DT, this.modelSearch.SLIP_NO, this.modelSearch.ITEM, 
                this.user.THR_ABEMP_PK, this.modelSearch.v_user_yn ? 'Y' : 'N', this.modelSearch.WH_PK, this.modelSearch.COMPANY, this.user.PK,
                this.modelSearch.DATA_TYPE, this.modelSearch.STATUS]
      }
      this.dsGrdSearch = await this._dsoCall(dso, 'select', false);
    },
    /*NOTE: */
		async LG_LST_5010020(_param) {
			const dso = {
        type: 'list',
        selpro: 'LG_LST_5010020',
        para: _param
			}
			switch(_param[0]){
        case "COMPANY":
          this.dataList.lstCompany = await this._dsoCall(dso, 'select', false);
          this.modelSearch.COMPANY = this.dataList.lstCompany.length>0 ? this.dataList.lstCompany[0].CODEKEY : "";
          this.onChangeField('lstCompanySearch');
        break;
        case "WAREHOUSE":
          this.dataList.lstWH = await this._dsoCall(dso, 'select', false);
          this.dataList.lstWH.unshift({CODEKEY: "", CODEDESC: "All"});
          this.modelSearch.WH_PK = "";
          this.modelMaster.RTN_WH_PK = "";
          break;
        case 'SLIP_TYPE':
          this.dataList.lstSlipType = await this._dsoCall(dso, 'select', false);
          this.dataList.lstSlipType.unshift({CODEKEY: "", CODEDESC: ""});
          this.modelMaster.SLIP_TYPE = "";
          break;
        case 'CCY':
          this.dataList.lstCCY = await this._dsoCall(dso, 'select', false);
          if(this.dataList.lstCCY.length>0){
            this.modelMaster.CCY = this.dataList.lstCCY[0].CODEKEY;
          }else{
            this.dataList.lstCCY.unshift({CODEKEY: "", CODEDESC: ""});
            this.modelMaster.CCY = "";
          }
          break;
        case 'DEST_PORT':
          this.dataList.lstDestPort = await this._dsoCall(dso, 'select', false);
          this.dataList.lstDestPort.unshift({CODEKEY: "", CODEDESC: ""});
          this.modelMaster.DEST_PORT = "";
          break;
        case 'LGIN0310':
          var _dataTemp = await this._dsoCall(dso, 'select', false);
          this.DAYS = _dataTemp[0].DAYS;
          this.FROM_HOUR = _dataTemp[0].FROM_HOUR;
          this.TO_HOUR = _dataTemp[0].TO_HOUR;
          break;
      }
    },
    async LG_PRO_5010021(_process_type) {
      const dso = {
        type: 'process',
        updpro: 'LG_PRO_5010021',
        para: [this.modelMaster.PK, this.modelMaster.DATA_TYPE, _process_type],
      }
      let row = await this._dsoCall(dso, 'update', false);
      if (row) {
        this.showNotification("success", "Information", this.$t('success'));
        this.DSO_LG_5010021_1('select');
      }
    },
  }
}
</script>
