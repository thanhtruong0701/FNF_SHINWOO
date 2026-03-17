<template>
	<v-container fluid class="px-0 pt-0">
		<v-row>
			<v-col :md="cols_left" :sm="cols_left" cols="12" class="clsLeft">
				<v-row align="center" justify="space-between" no-gutters>
					<v-col md="12" sm="12" cols="12" style="display:none">
						<v-select :label="$t('company')" v-model="lstCompany" :items="itemCompany" item-text="PARTNER_NAME" item-value="PK" persistent-hint :disabled="isProcessing"></v-select>
					</v-col>
				</v-row>
				<v-row align="center" justify="space-between" no-gutters>
					<v-col cols="12">
						<v-card outlined tile>
							<v-container fluid class="py-0">
								<v-row align="center" justify="space-between" no-gutters>
									<v-col md="12" sm="12" cols="12">
										<v-select v-model="lstReqType" :items="itemReqType" item-text="CODE_NM" item-value="PK" :label="$t('req_type')" persistent-hint :disabled="isProcessing"></v-select>
									</v-col>
								</v-row>
								<v-row align="center" justify="space-between" no-gutters>
									<v-col md="12" sm="12" cols="12">
										<v-text-field clearable dense hide-details outlined :label="$t('req_slip_no')" v-model="txtSlipNo" :disabled="isProcessing"></v-text-field>
									</v-col>
								</v-row>
								<v-row align="center" justify="space-between" no-gutters>
									<v-col md="12" sm="12" cols="12">
										<v-select v-model="lstMoldGroup" :items="itemMoldGroup" item-text="GRP_NM" item-value="PK" :label="$t('mold_group')" persistent-hint :disabled="isProcessing"></v-select>
									</v-col>
								</v-row>
								<v-row align="center" justify="space-between" no-gutters>
									<v-col md="12" sm="12" cols="12">
										<v-text-field clearable dense hide-details outlined :label="$t('mold')" v-model="txtMold" :disabled="isProcessing"></v-text-field>
									</v-col>
								</v-row>
								<v-row align="center" justify="space-between" no-gutters>
									<v-col md="12" sm="12" cols="12">
										<v-select v-model="lstReqStatus" :items="itemReqStatus" item-text="CODE_NM" item-value="PK" :label="$t('status')" persistent-hint :disabled="isProcessing"></v-select>
									</v-col>
								</v-row>
								<v-row align="center" justify="space-between" no-gutters>
									<v-col md="6" sm="6" cols="12">
										<date-picker :label="$t('req_from_date')" @returnValue="inputFromDate = $event" :inputValue="inputFromDate"></date-picker>
									</v-col>
									<v-col md="5" sm="5" cols="12">
										<date-picker :label="$t('req_to_date')" @returnValue="inputToDate = $event" :inputValue="inputToDate"></date-picker>
									</v-col>
									<v-col md="1" sm="1" cols="12">
										<v-btn icon tile :color="currentTheme" :disabled="isProcessing" @click="searchLeft">
											<v-icon>mdi-magnify</v-icon>
										</v-btn>
									</v-col>
								</v-row>
							</v-container>
						</v-card>
					</v-col>
				</v-row>
				<!-- Search Panel -->
				<v-row align="center" justify="center">
					<v-card outlined tile>
						<v-container fluid class="py-0">
							<v-row align="center" justify="center">
								<v-col cols="12" class="py-0">
									<v-card outlined tile v-resize="onResize">
										<DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataListSearch" :height="heightGridLeft" :row-alternation-enabled="false" :show-borders="true" :show-row-lines="true" ref="grdLeft" @row-click="onSearchMaster" @rowPrepared="OnRowPrepared" :column-auto-width="true">
											<DxEditing :allow-updating="true" mode="cell" />
											<DxPaging :enabled="false" />
											<DxColumn data-field="STATUS_NM" :allow-editing="false" :caption="$t('status')"></DxColumn>
											<DxColumn data-field="REQ_NO" :allow-editing="false" :caption="$t('req_no')"></DxColumn>
											<DxColumn data-field="REQ_DATE" :allow-editing="false" :caption="$t('req_date')" data-type="date"></DxColumn>
											<DxColumn data-field="MOLD_CODE" :allow-editing="false" :caption="$t('mold_code')"></DxColumn>
											<DxColumn data-field="MOLD_NAME" :allow-editing="false" :caption="$t('mold_name')"></DxColumn>
											<DxColumn data-field="REQ_TYPE_NM" :allow-editing="false" :caption="$t('req_type')"></DxColumn>
	
											<DxSelection mode="single" show-check-boxes-mode="none" />
										</DxDataGrid>
									</v-card>
								</v-col>
							</v-row>
							<v-row>
								<v-col md="2" sm="2" cols="12" style="border:1px">
									<input :placeholder="$t('status')" />
								</v-col>
								<v-col md="4" sm="4" cols="12">
									<v-text-field v-model="txtRequestQty" :label="$t('request')" dense outlined hide-details readonly color="red" class="clsRequestQty" :disabled="isProcessing"></v-text-field>
								</v-col>
								<v-col md="4" sm="4" cols="12">
									<v-text-field :label="$t('decision')" dense outlined hide-details readonly v-model="txtDecisionQty" background-color="#e2efda" :disabled="isProcessing"></v-text-field>
								</v-col>
							</v-row>
							<v-row>
								<v-col md="2" sm="2" cols="12"> </v-col>
								<v-col md="4" sm="4" cols="12">
									<v-text-field :label="$t('result')" dense outlined hide-details readonly v-model="txtResultQty" background-color="#ffff00" :disabled="isProcessing"></v-text-field>
								</v-col>
								<v-col md="4" sm="4" cols="12">
									<v-text-field :label="$t('completion')" dense outlined hide-details readonly v-model="txtCompletionQty" background-color="#f2f2f2" :disabled="isProcessing"></v-text-field>
								</v-col>
							</v-row>
						</v-container>
					</v-card>
				</v-row>
			</v-col>
			<v-col :md="cols_right" :sm="cols_right" cols="12">
				<v-row>
					<v-col md="11" sm="11" cols="12">
						<v-btn class="ma-1 pr-1" icon tile color="success" @click="onShowLeft" :disabled="isProcessing">
							<v-icon>{{
									this.isShowLeft == true
										? "mdi-arrow-left-thick"
										: "mdi-arrow-right-thick"
								}}</v-icon>
						</v-btn>
						<v-btn-toggle dense mandatory :color="currentTheme" v-model="toggleForm" :disabled="true">
							<v-btn value="Request" small :disabled="this.status == '1' ? false : true">{{ $t("request") }}</v-btn>
							<v-btn value="Decision" small :disabled="this.status == '10' ? false : true">{{ $t("decision") }}</v-btn>
							<v-btn value="Task_Result" small :disabled="this.status == '20' ? false : true">{{ $t("task_result") }}</v-btn>
							<v-btn value="Completion" small :disabled="
										this.status == '30' || this.status == '40' ? false : true
									">{{ $t("completion") }}</v-btn>
						</v-btn-toggle>
					</v-col>
				</v-row>
				<v-card outlined v-resize="onResize">
					<v-container fluid>
						<v-row no-gutters class="pa-2 brown lighten-5 accent-4 white--text">
							<v-col md="10" sm="10" cols="12">
								<input :placeholder="$t('request_master')" />
							</v-col>
							<v-col md="2" sm="2" cols="12">
								<v-btn small @click="onShowRequest">
									<v-icon>
										mdi-arrow-down
									</v-icon>
								</v-btn>
							</v-col>
						</v-row>
	
						<!-- <div id="idRequest" style="width:100% ; align:left"> -->
						<!-- <v-row no-gutters class="idRequest" >                   -->
						<v-row no-gutters v-show="this.isShowRequest" class="pt-2">
							<v-col md="12" sm="12" cols="12" class="d-flex align-center">
								<v-text-field dense :label="$t('req_no')" v-model="txtReqNo" :readonly="isDisRequest" :clearable="isDisRequest ? false : true" class="pr-2"></v-text-field>
								<span style="font-size: 10px;">{{ $t("req_date") }}
								</span>
								<DxDateBox dense type="datetime" :display-format="formatDate" v-model="txtReqDateTime" :label="$t('req_date')" :placeholder="$t('req_date')" :hint="$t('req_date')" @valueChanged="changedReqDate" class="pr-2" />
								<v-select v-model="lstLineGroup" dense :items="itemLineGroup" item-text="GROUP_NAME" item-value="PK" :label="$t('line_group')" persistent-hint :disabled="isDisRequest" class="pr-2"></v-select>
								<v-select v-model="lstLine" dense :items="itemLine" item-text="LINE_NAME" item-value="PK" :label="$t('line')" persistent-hint :disabled="isDisRequest" class="pr-2"></v-select>
								<v-text-field dense :label="$t('qm')" v-model="txtQM" @dblclick="openQMEmployeeDialog" :readonly="true" :clearable="isDisRequest ? false : true" @click:clear="onClearQMEmp" :placeholder="$t('double_click_open_popup')"></v-text-field>
	
								<v-btn icon tile color="success" @click="onAddNewReq">
									<v-icon>mdi-plus-thick</v-icon>
								</v-btn>
								<v-btn icon tile color="error" @click="onSaveDel" :disabled="isDisRequest">
									<v-icon>mdi-delete</v-icon>
								</v-btn>
								<v-btn icon tile :color="currentTheme" @click="onSaveReq" :disabled="isDisRequest">
									<v-icon>mdi-content-save</v-icon>
								</v-btn>
								<v-btn icon tile :color="currentTheme" @click="onFileRequest">
									<v-icon>mdi-paperclip</v-icon>
								</v-btn>
							</v-col>
						</v-row>
						<!-- <v-row no-gutters class="idRequest"> -->
						<v-row no-gutters v-show="this.isShowRequest">
							<v-col md="12" sm="12" cols="12" class="d-flex align-center">
								<v-text-field dense :label="$t('mold id')" v-model="txtMoldID" @dblclick="openMoldID" @click:clear="onClearMoldID" :placeholder="$t('double_click_open_popup')" :readonly="isDisRequest" :clearable="isDisRequest ? false : true" class="pr-2"></v-text-field>
								<v-select v-model="lstReqDept" dense :items="itemReqDept" item-text="DEPT_NAME" item-value="PK" :label="$t('request_dept')" persistent-hint :disabled="isDisRequest" class="pr-2"></v-select>
								<v-text-field dense :label="$t('request_employee')" v-model="txtReqEmp" @dblclick="openEmployeeDialog" :readonly="true" :clearable="isDisRequest ? false : true" @click:clear="onClearEmp" :placeholder="$t('double_click_open_popup')" class="pr-2"></v-text-field>
								<v-select v-model="lstRevDept" dense :items="itemRevDept" item-text="DEPT_NAME" item-value="PK" :label="$t('receive_dept')" persistent-hint :disabled="isDisRequest" class="pr-2"></v-select>
								<v-text-field dense :label="$t('receive_employee')" v-model="txtRevEmp" @dblclick="openRevEmpDialog" :clearable="isDisRequest ? false : true" :readonly="true" @click:clear="onClearRevEmp" :placeholder="$t('double_click_open_popup')" class="pr-2"></v-text-field>
								<v-text-field dense :label="$t('rnd')" v-model="txtRND" @dblclick="openRDEmployeeDialog" :readonly="true" :clearable="isDisRequest ? false : true" @click:clear="onClearRDEmp" :placeholder="$t('double_click_open_popup')" class="pr-2"></v-text-field>
							</v-col>
						</v-row>
	
						<!-- <v-row no-gutters class="idRequest"> -->
						<v-row no-gutters v-show="this.isShowRequest">
							<v-col md="12" sm="12" cols="12">
								<v-textarea v-model="txtReqDesc" :auto-grow="autoGrow" :counter="counter ? counter : false" :filled="filled" :flat="flat" :hint="hint" :label="$t('description')" :loading="loading" :no-resize="noResize" :outlined="outlined" :persistent-hint="persistentHint" :placeholder="placeholder" :rounded="rounded" :row-height="rowHeight" :rows="rowsReqDesc" :shaped="shaped" :single-line="singleLine" :solo="solo" :readonly="isDisRequest" :clearable="isDisRequest ? false : true"></v-textarea>
							</v-col>
						</v-row>
	
						<!-- <v-row no-gutters class="clsSubRequest" > -->
						<v-row no-gutters v-show="isShowRequest">
							<v-col md="6" sm="6" cols="12"></v-col>
							<v-col md="2" sm="2" cols="12">
								<v-btn small @click="onSubmitRequest" :disabled="isSubRequest">{{ $t("submit") }}
								</v-btn>
							</v-col>
							<v-col md="2" sm="2" cols="12">
								<v-btn small @click="onCancelSubmitRequest">{{
										$t("cancel")
									}}</v-btn>
							</v-col>
						</v-row>
						<MoldIDdialog ref="MoldIDdialog" @returnMoldIDInfo="mappingMoldID"></MoldIDdialog>
	
						<NewMoldIDdialog ref="NewMoldIDdialog" @returnMoldIDInfo="mappingNewMoldID"></NewMoldIDdialog>
	
						<employeedialog ref="employeeDialog" @callBackData="mappingEmp"></employeedialog>
	
						<employeedialog ref="qhDialog" @callBackData="mappingQMEmp"></employeedialog>
						<employeedialog ref="RDDialog" @callBackData="mappingRDEmp"></employeedialog>
	
						<revempdialog ref="revempdialog" @callBackData="mappingRevEmp"></revempdialog>
	
						<decempdialog ref="decempdialog" @callBackData="mappingDecEmp"></decempdialog>
	
						<!-- <requestFileDialog
								ref="refAttachments"
								@returnUploadFile="mappingRequestFile"
							></requestFileDialog> -->
	
						<Attachments2FolderDialog ref="refAttachments" :table_name="attachments.table_name" :master_table="attachments.master_table" :master_table_pk="attachments.master_table_pk" folder="9550010" :height="750" @close="mappingRequestFile" />
	
						<delete-dialog ref="deleteDialog" :deleteProps="deleteProps" @returnDeletedItem="removeDeletedItem"></delete-dialog>
	
						<!-- </div> -->
					</v-container>
				</v-card>
	
				<v-card outlined v-resize="onResize">
					<v-container fluid>
						<v-row no-gutters class="pa-2 brown lighten-5 accent-4 white--text">
							<v-col md="10" sm="10" cols="12">
								<input :placeholder="$t('decision')" />
							</v-col>
							<v-col md="2" sm="2" cols="12">
								<v-btn small @click="onShowDecision">
									<v-icon>
										mdi-arrow-down
									</v-icon>
								</v-btn>
							</v-col>
						</v-row>
	
						<v-row no-gutters v-show="isShowDecision">
							<v-col md="2" sm="2" cols="12" class="pt-2 pr-2">
								<v-select v-model="lstReqType" dense :items="itemReqType" item-text="CODE_NM" item-value="PK" :label="$t('request_type')" persistent-hint :disabled="isDisDecision"></v-select>
							</v-col>
							<v-col md="2" sm="2" cols="12" class="pt-2 pr-2">
								<v-select v-model="lstDecDept" dense :items="itemDecDept" item-text="DEPT_NAME" item-value="PK" :label="$t('decision_dept')" persistent-hint :disabled="isDisDecision"></v-select>
							</v-col>
							<v-col md="2" sm="2" cols="12" class="pt-2 pr-2">
								<v-text-field dense hide-details outlined :label="$t('decision_employee')" v-model="txtDecEmp" @dblclick="openDecEmpDialog" :readonly="true" @click:clear="onClearDecEmp" :disabled="isDisDecision" :clearable="isDisDecision ? false : true" :placeholder="$t('double_click_open_popup')"></v-text-field>
							</v-col>
							<v-col md="2" sm="2" cols="12" class="pt-2 pr-2">
								<v-select v-model="lstProcess" dense :items="itemProcess" item-text="PROCESS_NAME" item-value="PK" :label="$t('process')" persistent-hint :disabled="isDisDecision"></v-select>
							</v-col>
							<v-col md="2" sm="2" cols="12" class="pt-2 pr-2">
								<v-text-field dense hide-details outlined :label="$t('new mold id')" v-model="txtNewMoldID" @dblclick="openNewMoldID" :readonly="true" @click:clear="onClearNewMoldID" :disabled="isReplace" :clearable="isDisDecision ? false : true" :placeholder="$t('double_click_open_popup')"></v-text-field>
							</v-col>
							<v-col md="2" sm="2" cols="12" class="pt-2 pr-2">
								<v-text-field clearable dense hide-details outlined :label="$t('new_request_no')" v-model="txtOldMoldID" :disabled="true"></v-text-field>
							</v-col>
						</v-row>
	
						<v-row no-gutters v-show="isShowDecision">
							<v-col md="2" sm="2" cols="12"></v-col>
	
							<v-col md="2" sm="2" cols="12">
								<v-btn icon tile color="error" :disabled="isDisDecision">
									<v-icon>mdi-delete</v-icon>
								</v-btn>
								<v-btn icon tile :color="currentTheme" :disabled="isDisDecision" @click="onSaveReq">
									<v-icon>mdi-content-save</v-icon>
								</v-btn>
							</v-col>
							<v-col md="4" sm="4" cols="12">
								<v-btn small @click="onConfirmDecision" :disabled="isSubDecision">{{ $t("confirm") }}</v-btn>
								<v-btn small @click="onSubmitRequest">{{
										$t("cancel")
									}}</v-btn>
							</v-col>
						</v-row>
					</v-container>
				</v-card>
				<v-card outlined v-resize="onResize">
					<v-container fluid>
						<v-row no-gutters class="pa-2 brown lighten-5 accent-4 white--text">
							<v-col md="10" sm="10" cols="12">
								<input :placeholder="$t('task_result')" />
							</v-col>
							<v-col md="2" sm="2" cols="12">
								<v-btn small @click="onShowTask">
									<v-icon>
										mdi-arrow-down
									</v-icon>
								</v-btn>
							</v-col>
						</v-row>
	
						<v-row align="center" justify="center" v-show="isShowTask">
							<v-textarea v-model="txtTaskDesc" :auto-grow="autoGrow" :counter="counter ? counter : false" :filled="filled" :flat="flat" :hint="hint" :label="$t('description')" :loading="loading" :no-resize="noResize" :outlined="outlined" :persistent-hint="persistentHint" :placeholder="placeholder" :rounded="rounded" :row-height="rowHeight" :rows="rowsTask" :shaped="shaped" :single-line="singleLine" :solo="solo" :readonly="isDisTaskResult" :clearable="isDisTaskResult ? false : true"></v-textarea>
							<v-card outlined tile v-resize="onResize">

								<DataGridView column-resizing-mode="widget" ref="grdTask" :header="headerGrdD" select_mode="Single" :auto_load="false" :max_height="heightGridTask" sel_procedure="LG_SEL_9550010_TASK" upd_procedure="LG_UPD_9550010_TASK" @cellDblClick="onCellDbClickTask" @onCellPrepared="OnRowPrepared2"  :filter_paras="filterPara1" :update_paras="updatePara1" :typeDate="false"/>

								<!-- <DxDataGrid column-resizing-mode="widget" :allow-column-resizing="true" :data-source="dataListTask" :height="heightGridTask" :row-alternation-enabled="true" :show-borders="true" :show-row-lines="true" :loadPanel="{
											enabled: true,
											text: $t('is_loading', 'common')
										}" :no-data-text="$t('no_data', 'common')" ref="grdTask" :column-auto-width="true" @selection-changed="selectionChangedDetail" @row-updated="checkUpdatedItem" dateSerializationFormat="yyyyMMdd HH:mm" @cellDblClick="onCellDbClickTask" @cellPrepared="OnRowPrepared2">
									<DxPaging :enabled="false" />
	
									<DxKeyboardNavigation :edit-on-key-press="true" />
									<DxColumn data-field="SEQ" :allow-editing="false" :caption="$t('seq')" alignment="center"></DxColumn>
									<DxColumn :caption="$t('request')" alignment="center">
										<DxColumn data-field="MA_TASK_ID" :allow-editing="false" :caption="$t('task_id')"></DxColumn>
										<DxColumn data-field="MA_TASK_NAME" :allow-editing="false" :caption="$t('task_name')"></DxColumn>
										<DxColumn data-field="MA_TASK_TYPE" :allow-editing="true" :caption="$t('task_type')">
											<DxLookup :data-source="lstTaskType" value-expr="CODE" display-expr="NAME" />
										</DxColumn>
										<DxColumn data-field="REQ_ESTIMATE" :allow-editing="isDisTaskResult ? false : true" :caption="$t('estimate_date')" data-type="datetime" format="yyyy-MM-dd HH:mm"></DxColumn>
									</DxColumn>
									<DxColumn :caption="$t('result')" alignment="center">
										<DxColumn data-field="RESULT_START_DATE" :allow-editing="isDisTaskResult ? false : true" :caption="$t('start_date')" data-type="datetime" format="yyyy-MM-dd HH:mm"></DxColumn>
										<DxColumn data-field="RESULT_END_DATE" :allow-editing="isDisTaskResult ? false : true" :caption="$t('end_time')" data-type="datetime" format="yyyy-MM-dd HH:mm"></DxColumn>
										<DxColumn data-field="RESULT_MAIN_HOURS" :allow-editing="false" :caption="$t('main_hour')"></DxColumn>
										<DxColumn data-field="RESULT_STATUS" :allow-editing="isDisTaskResult ? false : true" :caption="$t('result')" :disabled="isDisTaskResult">
											<DxLookup display-expr="CODE_NM" value-expr="CODE" :data-source="itemResult_Status" />
										</DxColumn>
										<DxColumn data-field="REPEAT_YN" :allow-editing="isDisTaskResult ? false : true" :caption="$t('repeat')" disabled="true">
											<DxLookup display-expr="CODE_NM" value-expr="CODE" :data-source="itemREPEAT_YN" />
										</DxColumn>
										<DxColumn data-field="IMAGE_QTY" :allow-editing="false" :caption="$t('image')"></DxColumn>
										<DxColumn data-field="DESCRIPTION" :allow-editing="isDisTaskResult ? false : true" :caption="$t('comment')" :disabled="isDisTaskResult"></DxColumn>
										<DxColumn data-field="ATTACHED_FILE_QTY" :allow-editing="false" :caption="$t('attached_file')"></DxColumn>
										<DxColumn data-field="CRT_BY" :allow-editing="false" :caption="$t('create_by')"></DxColumn>
									</DxColumn>
	
									<DxSelection mode="single" show-check-boxes-mode="none" />
									<DxEditing mode="cell" start-edit-action="dblClick" :allow-updating="true" />
								</DxDataGrid> -->
							</v-card>
						</v-row>
	
						<v-row align="center" justify="center" v-show="isShowTask">
							<v-col md="4" sm="4" cols="12"></v-col>
							<v-col md="2" sm="2" cols="12">
								<v-btn icon tile color="error" :disabled="isDisTaskResult" @click="onDeleteTaskDialog">
									<v-icon>mdi-delete</v-icon>
								</v-btn>
								<v-btn icon tile :color="currentTheme" @click="saveTask" :disabled="isDisTaskResult">
									<v-icon>mdi-content-save</v-icon>
								</v-btn>
							</v-col>
							<v-col md="4" sm="4" cols="12">
								<v-btn small @click="onConfirmTask" :disabled="isSubTaskResult">{{ $t("confirm") }}</v-btn>
								<v-btn small @click="onConfirmDecision">{{
										$t("cancel")
									}}</v-btn>
							</v-col>
						</v-row>
	
						<delete-confirm v-if="deleteDialog" @onCloseDialog="deleteDialog = false" @onConfirm="onDeleteTask"></delete-confirm>
					</v-container>
				</v-card>
				<v-card outlined v-resize="onResize">
					<v-container fluid>
						<v-row no-gutters class="pa-2 brown lighten-5 accent-4 white--text">
							<v-col md="10" sm="10" cols="12">
								<input :placeholder="$t('response_description')" />
							</v-col>
							<v-col md="2" sm="2" cols="12">
								<v-btn small @click="onShowCompletion">
									<v-icon>
										mdi-arrow-down
									</v-icon>
								</v-btn>
							</v-col>
						</v-row>
						<v-row no-gutters v-show="isShowCompletion">
							<v-col md="1" sm="1" cols="12">
								<span style="font-size: 10px;">{{ $t("end_date") }}
								</span>
							</v-col>
	
							<v-col md="2" sm="2" cols="12">
								<DxDateBox dense type="datetime" :display-format="formatDate" :value="txtResEndDate" :label="$t('end_date')" :placeholder="$t('end_date')" :hint="$t('end_date')" @valueChanged="changedResDate" @opened="OpenedEndDate()">
								</DxDateBox>
							</v-col>
							<v-col md="4" sm="4" cols="12" class="clsSubCompletion">
								<v-btn icon tile color="error" :disabled="isDisCompletion" @click="onClearRespon">
									<v-icon>mdi-delete</v-icon>
								</v-btn>
								<v-btn icon tile :color="currentTheme" :disabled="isDisCompletion" @click="onSaveReq">
									<v-icon>mdi-content-save</v-icon>
								</v-btn>
								<v-btn icon tile :color="currentTheme" @click="onFileRespon">
									<v-icon>mdi-paperclip</v-icon>
								</v-btn>
							</v-col>
							<v-col md="4" sm="4" cols="12" class="clsSubCompletion">
								<v-btn small @click="onCompletion" :disabled="isSubCompletion">{{ $t("completion") }}</v-btn>
								<v-btn small @click="onConfirmTask">{{
										$t("cancel")
									}}</v-btn>
							</v-col>
						</v-row>
						<v-row no-gutters v-show="isShowCompletion">
							<v-col md="12" sm="12" cols="12">
								<v-textarea v-model="txtResDesc" :auto-grow="autoGrow" :counter="counter ? counter : false" :filled="filled" :flat="flat" :hint="hint" :label="$t('description')" :loading="loading" :no-resize="noResize" :outlined="outlined" :persistent-hint="persistentHint" :placeholder="placeholder" :rounded="rounded" :row-height="rowHeight" :rows="rowsResDesc" :shaped="shaped" :single-line="singleLine" :solo="solo" :readonly="isDisCompletion" :clearable="isDisCompletion ? false : true"></v-textarea>
							</v-col>
						</v-row>
					</v-container>
				</v-card>
			</v-col>
		</v-row>
	</v-container>
	</template>

<script>
import DatePicker from "@/components/control/DatePicker";
import moment from "moment";
import DeleteDialog from "@/components/dialog/DeleteDialog";
import DeleteConfirm from "@/components/dialog/DeleteConfirmDialog";

import CellGridCheckbox from "@/components/table/CellGridCheckbox";
import DxDateBox from "devextreme-vue/date-box";
import EmployeeDialog from "@/components/dialog/EmployeeDialog";

import CellGridTextField from "@/components/table/CellGridTextField";
import CellGridSelect from "@/components/table/CellGridSelect";
import CellGridDatePicker from "@/components/table/CellGridDatePicker";
import MOLD_DIALOG from "@/components/part/95/50/9550010_moldid";

export default {
  layout: "default",
  middleware: "user",

  components: {
    Request: () => import("@/components/part/95/50/9550010_tab"),
    Decision: () => import("@/components/part/95/50/9550010_tab"),
    Task_Result: () => import("@/components/part/95/50/9550010_tab"),
    Completion: () => import("@/components/part/95/50/9550010_tab"),
    "date-picker": DatePicker,
    DeleteDialog,
    DeleteConfirm,
    MoldIDdialog: MOLD_DIALOG,
    // requestFileDialog: () => import("@/components/dialog/ImageAttachmentDialog"),
    Attachments2FolderDialog: () => import("@/components/dialog/Attachments2FolderDialog"),
    
    NewMoldIDdialog: MOLD_DIALOG,
    employeedialog: () => import("@/components/dialog/EmployeeDialog"),
    revempdialog: () => import("@/components/dialog/EmployeeDialog"),
    decempdialog: () => import("@/components/dialog/EmployeeDialog"),

    CellGridCheckbox,
    DxDateBox,
    CellGridTextField,
    CellGridSelect,
    CellGridDatePicker
  },

  data: () => ({
		headerGrdD:[],
		lstTaskType:[],
    toggleForm: "Request",
    inputToDate: "",
    startMenu3: false,
    lstCompany: [],
    itemCompany: [],
    txtSlipNo: "",
    inputFromDate: "",
    startMenu2: false,
    lstReqType: "",
    itemReqType: [],

    inputSearch: "",
    searchType: "OBJ_ID",
    searchData: {
      value: "Request",
      type: "tab"
    },

    dataListSearch: [],
    lstMoldGroup: "",
    itemMoldGroup: [],
    itemReqStatus: [],
    lstReqStatus: "",
    txtMold: "",
    txtRequestQty: 0,
    txtDecisionQty: 0,
    txtResultQty: 0,
    txtCompletionQty: 0,
    isShowLeft: true,
    cols_right: 9,
    cols_left: 3,
    searchDataT: {
      value: "Y"
    },
    run_updated: "N",
    now: new Date(),
    refReqDate: false,
    txtReqDate: "",
    txtReqTime: null,
    menu2: false,
    modal2: false,
    lstLineGroup: "",
    itemLineGroup: [],
    lstLine: "",
    itemLine: [],
    txtMoldID: "",
    txtReqEmp: "",
    txtRevEmp: "",
    txtReqDesc: "",
    lstReqType: "",
    itemReqType: [],

    lstDecDept: "",
    itemDecDept: [],
    txtDecEmp: "",
    lstProcess: "",
    itemProcess: [],
    txtNewMoldID: "",
    txtOldMoldID: "",
    txtReqNo: "",
    tlg_ma_mold_pk: "",
    tlg_ma_mold_pk_new: "",
    tlg_ma_mold_pk_old: "",
    tco_company_pk: "",
    tlg_ma_req_m_pk: "",
    deleteDialog: false,
    deleteConfirm: false,

    //description
    autoGrow: true,
    autofocus: true,
    clearable: false,
    counter: 0,
    filled: false,
    flat: false,
    hint: "",
    loading: false,
    noResize: false,
    outlined: false,
    persistentHint: false,
    placeholder: "",
    rounded: false,
    rowHeight: 24,
    rows: 1,
    shaped: false,
    singleLine: false,
    solo: false,

    refResDate: false,
    txtResDate: "",

    menuResEndTime: false,
    txtResTime: "",
    req_emp_m_pk: "",
    rev_emp_m_pk: "",
    dec_emp_m_pk: "",

    itemReqDept: [],
    lstReqDept: "",
    itemRevDept: [],
    lstRevDept: "",
    current_date: "",
    isProcessing: false,
    status: "",
    status_nm: "",
    deleteProps: [],
    deleteConfirmProps: [],
    itemReqType: [],
    lstReqType: "",
    process_type: "",
    dataListTask: [],
    itemResult_Status: [
      {
        CODE: "OK",
        CODE_NM: "OK"
      },
      {
        CODE: "NG",
        CODE_NM: "NG"
      },
      {
        CODE: "",
        CODE_NM: ""
      }
    ],

    itemREPEAT_YN: [
      {
        CODE: "Y",
        CODE_NM: "Y"
      },
      {
        CODE: "N",
        CODE_NM: "N"
      },
      {
        CODE: "",
        CODE_NM: ""
      }
    ],

    selectedItemDataDetail: [],
    isDisRequest: true,
    isDisDecision: true,
    isDisTaskResult: true,
    isDisCompletion: true,
    selectedItemKeys: [],
    isShowRequest: false,
    isShowDecision: false,
    isShowTask: false,
    isShowCompletion: false,

    isSubRequest: false,
    isCancelRequest: false,
    isSubDecision: false,
    isCancelDecision: false,
    isSubTaskResult: false,
    isCancelTaskResult: false,
    isSubCompletion: false,
    isCancelCompletion: false,

    currentFile: undefined,
    progress: 0,
    message: "",

    fileInfos: [],
    isReplace: true,
    txtResDesc: "",
    txtReqDateTime: new Date(),
    // txtResEndDate: new Date(),
    txtResEndDate: "",
    changeTab: "",
    addnewYN: "N",
    txtTaskDesc: "",
    rowsReqDesc: 1,
    rowsTask: 1,
    rowsResDesc: 1,
    task_PK: "",
    isError: false,
    formatDate: "yyyy-MM-dd HH:mm",
    txtQM: "",
    txtQM_PK: "",
    txtRND: "",
    txtRND_PK: "",
    attachments: {
      table_name: null,
      master_table: null,
      master_table_pk: null,
    }
  }),

  computed: {
		updatePara1(){return ["TLG_MA_REQ_TASK_PK", "TLG_MA_REQ_M_PK", "TLG_MA_TASK_PK", "MA_TASK_TYPE", "SEQ", "TLG_MA_PROCESS_PK", "REQ_ESTIMATE", "RESULT_START_DATE", "RESULT_END_DATE", "RESULT_STATUS", "DESCRIPTION", "REPEAT_YN"]},
		filterPara1(){
			return [this.tlg_ma_req_m_pk, this.onCheckValue(this.lstProcess)]
		},
    user() {
      return this.$store.getters["auth/user"];
    },
    searchTypeList() {
      return [
        {
          text: this.$t("obj_id"),
          value: "OBJ_ID"
        },
        {
          text: this.$t("obj_name"),
          value: "OBJ_NAME"
        }
      ];
    },
    heightGridLeft() {
      if (this.windowWidth > 1919) {
        this.cols_left = 3;
        this.cols_right = 9;
      } else {
        this.cols_left = 4;
        this.cols_right = 8;
      }
      return this.windowHeight - 600;
    },
    heightGridTask() {
      if (this.windowHeight <= 754) {
        return this.windowHeight - 550;
      }
      return this.windowHeight - 650;
    }
  },

  mounted() {
    this.InitList();
  },

  created() {
    this.lstCompany = this.user.TCO_COMPANY_PK;
    this.onAddNewReq();
		this.loadLoopkup1()
  },
  watch: {
		isDisTaskResult(){
			this.initHeader()
		},
    dataListSearch(item) {
      this.txtRequestQty = 0;
      this.txtDecisionQty = 0;
      this.txtResultQty = 0;
      this.txtCompletionQty = 0;

      item.forEach(element => {
        if (element.STATUS == "1" || element.STATUS == "10") {
          this.txtRequestQty = this.txtRequestQty + 1;
        }

        if (element.STATUS == "20") {
          this.txtDecisionQty = this.txtDecisionQty + 1;
        }

        if (element.STATUS == "30") {
          this.txtResultQty = this.txtResultQty + 1;
        }

        if (element.STATUS == "40") {
          this.txtCompletionQty = this.txtCompletionQty + 1;
        }
      });
    },

    lstReqType(value) {
      if (value == "4") {
        this.isReplace = false;
      } else {
        this.isReplace = true;
      }
    },

    lstLineGroup(value) {
      this.getLine([this.tco_company_pk, value]);
    },
    lstProcess(value) {
      let result = "";
      this.searchTask([this.tlg_ma_req_m_pk, value]);
    },
    status(value) {
      this.onchangeStatus(value);
    },
    tlg_ma_req_m_pk(value)
    {
        this.searchTask([value, this.lstProcess]);
    }    
  },

  methods: {
		initHeader(){
			this.headerGrdD = [ 
				{ dataField: "SEQ", caption: this.$t("seq"), width: 120, allowEditing: false, },
				{ 
					caption: this.$t('request'), alignment: 'center',
					columns: [
						{ dataField: 'MA_TASK_ID', caption: this.$t('task_id'), allowEditing: false, },
						{ dataField: 'MA_TASK_NAME', caption: this.$t('task_name'), allowEditing: false, },
						{ 
							dataField: 'MA_TASK_TYPE', caption: this.$t('task_type'), allowEditing: true, 
							lookup: { dataSource: this.lstTaskType, displayExpr: "NAME", valueExpr: "CODE", },
						},
						{ dataField: 'REQ_ESTIMATE', caption: this.$t('estimate_date'), allowEditing: this.isDisTaskResult ? false : true, dataType: "datetime", },
					]
				},
				{ 
					caption: this.$t('result'), alignment: 'center',
					columns: [
						{ dataField: 'RESULT_START_DATE', caption: this.$t('start_date'), allowEditing: this.isDisTaskResult ? false : true, dataType: "datetime",},
						{ dataField: 'RESULT_END_DATE', caption: this.$t('end_time'), allowEditing: this.isDisTaskResult ? false : true, dataType: "datetime",},
						{ dataField: 'RESULT_MAIN_HOURS', caption: this.$t('main_hour'), allowEditing: false, },
						{ 
							dataField: 'RESULT_STATUS', caption: this.$t('result'), allowEditing: this.isDisTaskResult ? false : true, 
							lookup: { dataSource: this.itemResult_Status, displayExpr: "CODE_NM", valueExpr: "CODE", },
						},
						{ 
							dataField: 'REPEAT_YN', caption: this.$t('repeat'), allowEditing: this.isDisTaskResult ? false : true, 
							lookup: { dataSource: this.itemREPEAT_YN, displayExpr: "CODE_NM", valueExpr: "CODE", },
						},
						{ dataField: 'IMAGE_QTY', caption: this.$t('image'), allowEditing: false, },
						{ dataField: 'DESCRIPTION', caption: this.$t('comment'), allowEditing: this.isDisTaskResult ? false : true, },
						{ dataField: 'ATTACHED_FILE_QTY', caption: this.$t('attached_file'), allowEditing: false, },
						{ dataField: 'CRT_BY', caption: this.$t('create_by'), allowEditing: false, },
					]
				},
			]
		},
		async loadLoopkup1(){
			const dso1 = { type: "list", selpro: "LG_SEL_9550010_2", para: ['LGPC1120'] };
			const res1 = await this._dsoCall(dso1, "select", false);
			this.lstTaskType = res1
			this.initHeader()
		},
    async InitList() {
      const promises = [
        this.getCompany([this.user.USER_ID]),
        this.getReqType(),
        this.getMoldGroup(),
        this.getReqStatus(),
        this.getReqType(),
        this.getLineGroup([this.user.TCO_COMPANY_PK]),
        this.getDept([this.user.TCO_COMPANY_PK, this.user.PK]),
        this.getProcess([this.user.TCO_COMPANY_PK, "35"])
      ];
      await Promise.all(promises);
      this.lstCompany = this.user.TCO_COMPANY_PK;
      this.isShowRequest = true;
      this.isShowDecision = false;
      this.isShowTask = false;
      this.isShowCompletion = false;
    },

    async getReqType() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9550010_COMMON",
        para: ["LGPC1140"]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemReqType = result;
      } else {
        this.itemReqType = [];
      }
    },

    async getReqStatus() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9550010_COMMON",
        para: ["LGMM0001"]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemReqStatus = result;
      } else {
        this.itemReqStatus = [];
      }
    },

    async getMoldGroup() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9550010_MOLD_GROUP"
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemMoldGroup = result;
      } else {
        this.itemMoldGroup = [];
      }
    },

    async getCompany(paramsData) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9550010_COMPANY",
        para: paramsData
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemCompany = result;
      } else {
        this.itemCompany = [];
      }
    },

    async getDataGridLeft(p_params) {
      let pa = [];
      if (p_params) {
        let p_tco_company_pk =
          p_params[0] == "" || p_params[0] == "null" || p_params[0] == undefined
            ? ""
            : p_params[0];
        let p_req_type =
          p_params[1] == "" || p_params[1] == "null" || p_params[1] == undefined
            ? ""
            : p_params[1];
        let p_mold_group_pk =
          p_params[2] == "" || p_params[2] == "null" || p_params[2] == undefined
            ? ""
            : p_params[2];
        let p_status =
          p_params[3] == "" || p_params[3] == "null" || p_params[3] == undefined
            ? ""
            : p_params[3];
        let p_req_date_f =
          p_params[4] == "" || p_params[4] == "null" || p_params[4] == undefined
            ? ""
            : p_params[4];
        let p_req_date_t =
          p_params[5] == "" || p_params[5] == "null" || p_params[5] == undefined
            ? ""
            : p_params[5];
        let p_slip_no =
          p_params[6] == "" || p_params[6] == "null" || p_params[6] == undefined
            ? ""
            : p_params[6];
        let p_mold =
          p_params[7] == "" || p_params[7] == "null" || p_params[7] == undefined
            ? ""
            : p_params[7];

        pa = [
          p_tco_company_pk,
          p_req_type,
          p_mold_group_pk,
          p_status,
          p_req_date_f,
          p_req_date_t,
          p_slip_no,
          p_mold
        ];
      }
      const dso = {
        type: "grid",
        selpro: "LG_SEL_9550010_GRID_LEFT",
        para: pa //type array[]
      };
      this.dataListSearch = await this._dsoCall(dso, "select", true);
    },

    searchLeft() {
      this.getDataGridLeft([
        this.lstCompany ? this.lstCompany : "",
        this.lstReqType ? this.lstReqType : "",
        this.lstMoldGroup ? this.lstMoldGroup : "",
        this.lstReqStatus ? this.lstReqStatus : "",
        this.inputFromDate ? this.inputFromDate.split("-").join("") : "",
        this.inputToDate ? this.inputToDate.split("-").join("") : "",
        this.txtSlipNo ? this.txtSlipNo : "",
        this.txtMold ? this.txtSlipNo : ""
      ]);
    },

    CurrentDate() {
      let date = new Date();
      let yyyy = date.getFullYear();
      let month = ("0" + (date.getMonth() + 1)).slice(-2);
      let day = ("0" + date.getDate()).slice(-2);
      return yyyy + "-" + month + "-" + day;
    },

    getSearchParas() {
      let paras = [];
      let currentdate = this.CurrentDate();
      paras = [this.lstCompany, currentdate];

      return paras;
    },

    search() {
      let paras = this.getSearchParas();
      this.$refs[this.toggleForm].search(paras);
    },

    onSearchMaster(event) { 
        
      this.tlg_ma_req_m_pk = event.data.PK;
      this.searchReq([this.tlg_ma_req_m_pk]);   
    },

    OnRowPrepared(e) {
      if (e.rowType === "data") {
        switch (e.data.STATUS) {
          case "1":
            e.rowElement.style.color = "red";
            e.rowElement.style.backgroundColor = "white";
            break;
          case "10":
            e.rowElement.style.color = "red";
            e.rowElement.style.backgroundColor = "white";
            break;
          case "20":
            e.rowElement.style.backgroundColor = "#e2efda";
            break;
          case "30":
            e.rowElement.style.backgroundColor = "#ffff00";
            break;
          case "40":
            e.rowElement.style.backgroundColor = "#f2f2f2";
            break;
        }
      }
    },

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
          this.cols_left = 4;
          this.cols_right = 8;
        }
      }
    },

    onToggle(value) {
      this.toggleForm = value;
    },

    async onCallList() {
      const promises = [
        this.getReqType(),
        this.getLineGroup([this.user.TCO_COMPANY_PK]),
        this.getDept([this.user.TCO_COMPANY_PK, this.user.PK]),
        this.getProcess([this.user.TCO_COMPANY_PK, "35"])
      ];
      await Promise.all(promises);
    },
    openMoldID() {
      if (this.isDisRequest) {
        return;
      }
      this.$refs.MoldIDdialog.dialogIsShow = true;
    },

    onFileRequest() {
      if (this.tlg_ma_req_m_pk == "" || this.tlg_ma_req_m_pk == null) {
        return;
      }
      // this.$refs.refAttachments.masterPK = this.tlg_ma_req_m_pk;
      // this.$refs.refAttachments.table_name = "TLG_MA_REQ_M_IMG";
      // this.$refs.refAttachments.procedure_upload = "LG_UPD_9550010_REQUEST_FILE";
      // this.$refs.refAttachments.folder = "9550010";
      // this.$refs.refAttachments.procedure_search = "LG_SEL_9550010_REQUEST_FILE";
      // this.$refs.refAttachments.procedure_save = "LG_UPD_9550010_REQUEST_FILE_2";
      // this.$refs.refAttachments.isDisable = this.isDisRequest;

      this.attachments.table_name = "TLG_MA_REQ_M_IMG";
      this.attachments.master_table = "TLG_MA_REQ_M_IMG";
      this.attachments.master_table_pk = this.tlg_ma_req_m_pk;

      this.$refs.refAttachments.dialogIsShow = true;
    },

    openNewMoldID() {
      this.$refs.NewMoldIDdialog.dialogIsShow = true;
    },

    mappingMoldID(item) {
      this.tlg_ma_mold_pk = item.PK;
      this.txtMoldID = item.MOLD_CODE;
    },

    mappingNewMoldID(item) {
      this.tlg_ma_mold_pk_new = item.PK;
      this.txtNewMoldID = item.MOLD_CODE;
    },

    onClearMoldID() {
      this.tlg_ma_mold_pk = "";
      this.txtMoldID = "";
    },

    onClearNewMoldID() {
      this.tlg_ma_mold_pk_new = "";
      this.txtNewMoldID = "";
    },

    openEmployeeDialog() {
      if (this.isDisRequest) {
        return;
      }
      this.$refs.employeeDialog.dialogIsShow = true;
      let ReqDeptindex = this.itemReqDept.findIndex(
        element => element.PK == this.lstReqDept
      );
      let ReqDeptCompany = this.itemReqDept[ReqDeptindex].TCO_COMPANY_PK;
      this.$refs.employeeDialog.selectedCompany = ReqDeptCompany;
      this.$refs.employeeDialog.selectedOrg = this.lstReqDept;
    },

    openQMEmployeeDialog() {
      if (this.isDisRequest) {
        return;
      }
      this.$refs.qhDialog.dialogIsShow = true;
      this.$refs.employeeDialog.selectedCompany = this.user.TCO_COMPANY_PK;
    },

    openRDEmployeeDialog() {
      if (this.isDisRequest) {
        return;
      }
      this.$refs.RDDialog.dialogIsShow = true;
      this.$refs.employeeDialog.selectedCompany = this.user.TCO_COMPANY_PK;
    },

    onClearRDEmp() {
      this.txtRND = "";
      this.txtRND_PK = "";
    },

    onClearEmp() {
      this.req_emp_m_pk = "";
      this.txtReqEmp = "";
    },

    mappingEmp(item) {
      this.req_emp_m_pk = item.PK;
      this.txtReqEmp = item.FULL_NAME;
    },

    mappingQMEmp(item) {
      this.txtQM_PK = item.PK;
      this.txtQM = item.FULL_NAME;
    },

    mappingRDEmp(item) {
      this.txtRND_PK = item.PK;
      this.txtRND = item.FULL_NAME;
    },

    onClearQMEmp() {
      this.txtQM_PK = "";
      this.txtQM = "";
    },

    openDecEmpDialog() {
      if (this.isDisDecision) {
        return;
      }

      let ReqDeptindex = this.itemDecDept.findIndex(
        element => element.PK == this.lstDecDept
      );
      let ReqDeptCompany = this.itemDecDept[ReqDeptindex].TCO_COMPANY_PK;
      this.$refs.decempdialog.selectedCompany = ReqDeptCompany;
      this.$refs.decempdialog.selectedOrg = this.lstDecDept;

      this.$refs.decempdialog.dialogIsShow = true;
    },

    onClearDecEmp() {
      this.dec_emp_m_pk = "";
      this.txtDecEmp = "";
    },

    mappingDecEmp(item) {
      this.dec_emp_m_pk = item.PK;
      this.txtDecEmp = item.FULL_NAME;
    },

    openRevEmpDialog() {
      if (this.isDisRequest) {
        return;
      }

      let ReqDeptindex = this.itemRevDept.findIndex(
        element => element.PK == this.lstRevDept
      );
      let ReqDeptCompany = this.itemRevDept[ReqDeptindex].TCO_COMPANY_PK;
      this.$refs.revempdialog.selectedCompany = ReqDeptCompany;
      this.$refs.revempdialog.selectedOrg = this.lstRevDept;

      this.$refs.revempdialog.dialogIsShow = true;
    },

    onClearRevEmp() {
      this.rev_emp_m_pk = "";
      this.txtRevEmp = "";
    },

    mappingRevEmp(item) {
      this.rev_emp_m_pk = item.PK;
      this.txtRevEmp = item.FULL_NAME;
    },

    async getLineGroup(params) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9550010_LINE_GROUP",
        para: params
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemLineGroup = result;
      } else {
        this.itemLineGroup = [];
      }
    },

    async getProcess(params) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9550010_PROCESS",
        para: params
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemProcess = result;
      } else {
        this.itemProcess = [];
      }
    },

    async getLine(params) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9550010_LINE",
        para: params
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemLine = result;
      } else {
        this.itemLine = [];
      }
    },

    async getDept(params) {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9550010_DEPT",
        para: params
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemReqDept = result;
        this.itemRevDept = result;
        this.itemDecDept = result;
      } else {
        this.itemReqDept = [];
        this.itemRevDept = [];
        this.itemDecDept = [];
      }
    },

    onChangeLinelist(item) {
      this.getLine([this.lstCompany, item.PK]);
    },

    search(paramsData) {
      (this.tco_company_pk = paramsData[0]),
        (this.current_date = paramsData[1]);
      this.getLineGroup([this.tco_company_pk]),
        this.getDept([this.user.TCO_COMPANY_PK, this.user.PK]),
        (this.txtReqDate = this.current_date);
    },

    onAddNewReq() {
      (this.tlg_ma_req_m_pk = ""),
        (this.txtReqNo = ""),
        (this.txtReqDate = this.current_date),
        (this.lstLineGroup = ""),
        (this.lstLine = ""),
        (this.txtMoldID = ""),
        (this.tlg_ma_mold_pk = ""),
        (this.lstReqDept = ""),
        (this.lstRevDept = ""),
        (this.txtReqEmp = ""),
        (this.req_emp_m_pk = ""),
        (this.txtRevEmp = ""),
        (this.rev_emp_m_pk = ""),
        (this.txtReqDesc = ""),
        (this.txtReqDateTime = this.now),
        (this.txtResEndDate = ""),
        (this.txtReqTime = this.getDateTime());
      this.status = 1;
      this.dataListTask = [];

      this.txtResDesc = "";
      this.txtTaskDesc = "";
      this.txtDecEmp = "";
      this.txtQM = "";
      this.txtRND = "";
      this.txtQM_PK = "";
      this.txtRND_PK = "";
    },

    async updReq(params) {
      const dso = {
        type: "process",
        updpro: "LG_UPD_9550010_1",
        para: params
      };
      const result = await this._dsoCall(dso, "process", false);
      this.tlg_ma_req_m_pk = result[0].TLG_MA_REQ_M_PK;
      if (this.$t(result[0].TLG_MA_REQ_M_PK) != "0") {
        this.showNotification("success", this.$t("success"), "", 10000);
        this.searchReq([result[0].TLG_MA_REQ_M_PK]);
      }
    },

    async searchReq(params) {
      const dso = {
        type: "process",
        updpro: "LG_SEL_9550010_1",
        para: params
      };
      const result = await this._dsoCall(dso, "process", false);

      if (result.length > 0) {
        (this.tlg_ma_req_m_pk = result[0].TLG_MA_REQ_M_PK),
          (this.txtReqNo = result[0].REQ_NO),
          (this.txtReqDate = result[0].REQ_DATE),
          (this.lstLineGroup =
            result[0].TLG_PB_LINE_GROUP_PK == "null"
              ? ""
              : result[0].TLG_PB_LINE_GROUP_PK),
          (this.lstLine =
            result[0].TLG_PB_LINE_PK == "null" ? "" : result[0].TLG_PB_LINE_PK),
          (this.txtMoldID =
            result[0].MOLD_CODE == "null" ? "" : result[0].MOLD_CODE),
          (this.tlg_ma_mold_pk =
            result[0].TLG_MA_MOLD_PK == "null" ? "" : result[0].TLG_MA_MOLD_PK),
          (this.lstReqDept =
            result[0].REQ_DEPT_PK == "null" ? "" : result[0].REQ_DEPT_PK),
          (this.lstRevDept =
            result[0].REV_DEPT_PK == "null" ? "" : result[0].REV_DEPT_PK),
          (this.txtReqEmp =
            result[0].REQ_EMP_NM == "null" ? "" : result[0].REQ_EMP_NM),
          (this.req_emp_m_pk =
            result[0].REQ_EMP_PK == "null" ? "" : result[0].REQ_EMP_PK),
          (this.txtRevEmp =
            result[0].REV_EMP_NM == "null" ? "" : result[0].REV_EMP_NM),
          (this.rev_emp_m_pk =
            result[0].REV_EMP_PK == "null" ? "" : result[0].REV_EMP_PK),
          (this.txtReqDesc =
            result[0].REQ_DESC == "null" ? "" : result[0].REQ_DESC),
          (this.status = result[0].STATUS == "null" ? "" : result[0].STATUS),
          (this.status_nm =
            result[0].STATUS_NM == "null" ? "" : result[0].STATUS_NM),
          (this.txtReqTime =
            result[0].REQ_TIME == "null" ? "" : result[0].REQ_TIME),
          (this.lstReqType =
            result[0].REQ_TYPE == "null" ? "" : result[0].REQ_TYPE),
          (this.lstDecDept =
            result[0].DECISION_DEPT_PK == "null"
              ? ""
              : result[0].DECISION_DEPT_PK),
          (this.dec_emp_m_pk =
            result[0].DECISION_EMP_PK == "null"
              ? ""
              : result[0].DECISION_EMP_PK),
          (this.lstProcess =
            result[0].TLG_MA_PROCESS_PK == "null"
              ? ""
              : result[0].TLG_MA_PROCESS_PK),
          (this.process_type =
            result[0].PROCESS_TYPE == "null" ? "" : result[0].PROCESS_TYPE),
          (this.tlg_ma_mold_pk_new =
            result[0].TLG_MA_MOLD_NEW == "null"
              ? ""
              : result[0].TLG_MA_MOLD_NEW),
          (this.tlg_ma_mold_pk_old =
            result[0].TLG_MA_MOLD_OLD == "null"
              ? ""
              : result[0].TLG_MA_MOLD_OLD),
          (this.txtNewMoldID =
            result[0].MOLD_CODE_NEW == "null" ? "" : result[0].MOLD_CODE_NEW),
          (this.txtOldMoldID =
            result[0].REQ_NO_OLD == "null" ? "" : result[0].REQ_NO_OLD),
          (this.txtResDate =
            result[0].RES_END_DATE == "null" ? "" : result[0].RES_END_DATE),
          (this.txtResTime =
            result[0].RES_END_TIME == "null" ? "" : result[0].RES_END_TIME),
          (this.txtResDesc =
            result[0].RESPONSE == "null" ? "" : result[0].RESPONSE),
          (this.txtTaskDesc = result[0].TASK_DESC),
          (this.txtDecEmp = result[0].DECISION_EMP_NM),
          (this.txtQM = result[0].QM_DESC),
          (this.txtRND = result[0].RND_DESC),
          (this.rev_emp_m_pk = result[0].REV_EMP_PK);
      }
      if (this.txtReqDate != null) {
        this.txtReqDateTime = new Date(this.txtReqDate + " " + this.txtReqTime);
      }
      this.txtResEndDate = "";
      if (this.txtResDate != null) {
        this.txtResEndDate = new Date(this.txtResDate + " " + this.txtResTime);
      }

      if (this.txtReqDesc != null && this.txtReqDesc != "") {
        this.rowsReqDesc =
          this.txtReqDesc.split(/\r\n|\r|\n/).length == 0
            ? 1
            : this.txtReqDesc.split(/\r\n|\r|\n/).length;
      }

      if (this.txtTaskDesc != null && this.txtTaskDesc != "") {
        this.rowsTask =
          this.txtTaskDesc.split(/\r\n|\r|\n/).length == 0
            ? 1
            : this.txtTaskDesc.split(/\r\n|\r|\n/).length;
      }

      if (this.txtResDesc != null && this.txtResDesc != "") {
        this.rowsResDesc =
          this.txtResDesc.split(/\r\n|\r|\n/).length == 0
            ? 1
            : this.txtResDesc.split(/\r\n|\r|\n/).length;
      }
			this.$refs.grdTask.loadData()
    },

    onCheckValue(value) {
      let result = "";

      if (typeof value == "object" && value != undefined) {
        if (!value.hasOwnProperty("PK")) {
          result = "";
        } else {
          if (value.PK == "" || value.PK == "null" || value.PK == undefined) {
            result = "";
          } else {
            result = value.PK;
          }
        }
      } else {
        if (value == "" || value == "null" || value == undefined) {
          result = "";
        } else {
          result = value;
        }
      }

      return result;
    },

    onSaveReq() {
      let action = "UPDATE";

      this.txtReqDate = this.txtReqDateTime
        .toISOString()
        .substr(0, 10)
        .replace(/-/g, "");
      this.txtReqTime =
        this.txtReqDateTime.getHours() + ":" + this.txtReqDateTime.getMinutes();

      if (this.txtResEndDate != "") {
        this.txtResDate = this.txtResEndDate
          .toISOString()
          .substr(0, 10)
          .replace(/-/g, "");
        this.txtResTime =
          this.txtResEndDate.getHours() + ":" + this.txtResEndDate.getMinutes();
      }

      if (this.tlg_ma_req_m_pk == "") {
        action = "INSERT";
      }
      let index_spacce = "";
      let index_minus = "";

      let params = [
        action,
        this.tlg_ma_req_m_pk,
        this.txtReqNo,
        this.txtReqDate.split("-").join(""),
        this.txtReqTime,
        this.lstLineGroup,
        this.lstLine,
        this.tlg_ma_mold_pk,
        this.req_emp_m_pk,
        this.lstReqDept,
        this.rev_emp_m_pk,
        this.lstRevDept,
        this.status,
        this.txtReqDesc,
        this.lstReqType,
        this.lstDecDept,
        this.dec_emp_m_pk,
        this.lstProcess,
        this.process_type,
        this.tlg_ma_mold_pk_new,
        this.tlg_ma_mold_pk_old,
        this.txtResDate == null ? "" : this.txtResDate.split("-").join(""),
        this.txtResTime,
        this.txtResDesc,
        this.txtTaskDesc,
        this.txtQM,
        this.txtRND,
        this.txtQM_PK,
        this.txtRND_PK
      ];
      this.updReq(params);
    },

    onSaveDel() {
      this.$refs.deleteDialog.dialogIsShow = true;

      let action = "DELETE";

      let params = [ action, this.onCheckValue(this.tlg_ma_req_m_pk), "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "" ];

      this.deleteProps = {
        proc: "LG_UPD_9550010_1",
        para: params,
        arrayName: ""
      };
    },

    removeDeletedItem(deletedItemPK, arrayName) {
      if (deletedItemPK && arrayName) {
        const idx = this[arrayName].findIndex(x => x.PK === deletedItemPK);
        if (idx > -1) {
          this[arrayName].splice(idx, 1);
        }
      }
      this.onAddNewReq();
    },

    getDateTime() {
      let date = new Date();

      let hour = date.getHours();

      hour = hour < 10 ? "0" + hour : hour;

      let min = date.getMinutes();
      min = min < 10 ? "0" + min : min;

      return hour + ":" + min;
    },

    async getReqType() {
      const dso = {
        type: "list",
        selpro: "LG_SEL_9550010_COMMON",
        para: ["LGPC1140"]
      };
      const result = await this._dsoCall(dso, "select", false);
      if (result) {
        this.itemReqType = result;
      } else {
        this.itemReqType = [];
      }
    },

    async searchTask(paramsData) {
      const dso = {
        type: "grid",
        selpro: "LG_SEL_9550010_TASK",
        para: paramsData
      };
      
      let result =  await this._dsoCall(dso, "select", false);      
      if(result)
      {
          this.dataListTask = await this._dsoCall(dso, "select", false);
      }      
      //this.dataListTask = await this._dsoCall(dso, "select", false);
    },

    async saveTask2(dblist) {
      // this.$refs.grdTask.instance.saveEditData();

      // const dso = {
      //   type: "grid",
      //   selpro: "LG_SEL_9550010_TASK",
      //   updpro: "LG_UPD_9550010_TASK",
      //   para: [this.tlg_ma_req_m_pk, this.onCheckValue(this.lstProcess)],
      //   elname: [
      //     "_rowstatus",
      //     "TLG_MA_REQ_TASK_PK",
      //     "TLG_MA_REQ_M_PK",
      //     "TLG_MA_TASK_PK",
      //     "MA_TASK_TYPE",
      //     "SEQ",
      //     "TLG_MA_PROCESS_PK",
      //     "REQ_ESTIMATE",
      //     "RESULT_START_DATE",
      //     "RESULT_END_DATE",
      //     "RESULT_STATUS",
      //     "DESCRIPTION",
      //     "REPEAT_YN"
      //   ],
      //   data: dblist
      // };

      // this.dataListTask = await this._dsoCall(dso, "update", true);
      this.$refs.grdTask.saveData();
    },

    saveTask() {
      this.onSaveReq();
			this.$refs.grdTask.saveData()
      // this.$refs.grdTask.instance.saveEditData().then(async () => {
      //   const dso = {
      //     type: "grid",
      //     selpro: "LG_SEL_9550010_TASK",
      //     updpro: "LG_UPD_9550010_TASK",
      //     para: [this.tlg_ma_req_m_pk, this.onCheckValue(this.lstProcess)],
      //     elname: [
      //       "_rowstatus",
      //       "TLG_MA_REQ_TASK_PK",
      //       "TLG_MA_REQ_M_PK",
      //       "TLG_MA_TASK_PK",
      //       "MA_TASK_TYPE",
      //       "SEQ",
      //       "TLG_MA_PROCESS_PK",
      //       "REQ_ESTIMATE",
      //       "RESULT_START_DATE",
      //       "RESULT_END_DATE",
      //       "RESULT_STATUS",
      //       "DESCRIPTION",
      //       "REPEAT_YN"
      //     ],
      //     data: this.dataListTask
      //   };

      //   this.dataListTask = await this._dsoCall(dso, "update", true);
      // });
    },

    async saveTaskByRow(params) {
      const dso = {
        type: "process",
        updpro: "LG_UPD_9550010_TASK",
        para: params
      };
      const result = await this._dsoCall(dso, "process", false);

      if (result.length > 0) {
        this.task_PK = result[0].TLG_MA_REQ_TASK_PK;
      }
    },

    selectionChangedDetail(e) {
      this.selectedItemDataDetail = e.selectedRowsData;
      this.selectedItemKeys = e.selectedRowKeys;
    },

    checkUpdatedItem(data) {
      data.data._rowstatus = "u";
    },

    onCallApprove(p_status_app) {
      let action = "UPDATE";
      let params = [action, this.tlg_ma_req_m_pk, p_status_app];

      this.onStatusRequest(params);
    },

    async onStatusRequest(params) {
      const dso = {
        type: "process",
        updpro: "LG_UPD_9550010_SUBMIT",
        para: params
      };
      const result = await this._dsoCall(dso, "process", false);

      if (result) {
        if (this.$t(result[0].TLG_MA_REQ_M_PK) != "0") {
          this.showNotification( "success", this.$t("success"), "", 10000 );
          this.searchReq([this.tlg_ma_req_m_pk]);
        }
      }
    },

    async onSubmitRequest() {
      const promises = [this.onCallApprove("10")];
    },

    async onCancelSubmitRequest() {
      const promises = [this.onCallApprove("1")];
    },

    async onConfirmDecision() {
      const promises = [this.onCallApprove("20")];
    },

    onCancelConfirmDecision() {
      this.onCallApprove("10");
      // this.status = "10"
    },

    async onConfirmTask() {
      const promises = [this.onCallApprove("30")];
    },

    onCancelConfirmTask() {
      this.onCallApprove("20");
    },

    async onCompletion() {
      const promises = [this.onCallApprove("40")];
    },

    onCancelConfirmDecision() {
      this.onCallApprove("30");
    },

    onClearRespon() {
      this.txtResDate = "";
      this.txtResTime = "";
      this.onSaveReq();
    },

    onDeleteTaskDialog() {
      this.deleteDialog = true;
    },

    onDeleteTask() {
			this.$refs.grdTask.deleteRows()
      // for (let i = 0; i < this.selectedItemKeys.length; i++) {
      //   this.selectedItemKeys[i]._rowstatus = "d";
      // }

      // this.saveTask2(this.selectedItemKeys);
      // this.selectedItemKeys = [];
    },

    onShowRequest() {
      if (!this.isShowRequest) {
        this.isShowRequest = true;
      } else {
        this.isShowRequest = false;
      }
      this.isShowDecision = false;
      this.isShowTask = false;
      this.isShowCompletion = false;
    },

    onShowDecision() {
      if (!this.isShowDecision) {
        this.isShowDecision = true;
      } else {
        this.isShowDecision = false;
      }
      this.isShowRequest = false;
      this.isShowTask = false;
      this.isShowCompletion = false;
    },

    onShowTask() {
      this.$refs.grdTask.reFresh();
      if (!this.isShowTask) {
        this.isShowTask = true;
      } else {
        this.isShowTask = false;
      }
      this.isShowRequest = false;
      this.isShowDecision = false;
      this.isShowCompletion = false;
    },

    onShowCompletion() {
      if (!this.isShowCompletion) {
        this.isShowCompletion = true;
      } else {
        this.isShowCompletion = false;
      }
      this.isShowRequest = false;
      this.isShowDecision = false;
      this.isShowTask = false;
    },

    onCellDbClickTask(item) {
      if (
        item.column.dataField == "IMAGE_QTY" ||
        item.column.dataField == "ATTACHED_FILE_QTY"
      ) {
        item.data._rowstatus = "u";
        let params = [
          item.data._rowstatus,
          item.data.TLG_MA_REQ_TASK_PK,
          item.data.TLG_MA_REQ_M_PK,
          item.data.TLG_MA_TASK_PK,
          item.data.MA_TASK_TYPE,
          item.data.SEQ,
          item.data.TLG_MA_PROCESS_PK,
          item.data.REQ_ESTIMATE,
          item.data.RESULT_START_DATE,
          item.data.RESULT_END_DATE,
          item.data.RESULT_STATUS,
          item.data.DESCRIPTION,
          item.data.REPEAT_YN
        ];
        // this.$refs.refAttachments.dialogIsShow = true;
        // this.$refs.refAttachments.masterPK = item.data.TLG_MA_REQ_TASK_PK;
        // this.$refs.refAttachments.table_name = "TLG_MA_REQ_TASK";
        // this.$refs.refAttachments.procedure_upload = "sys_upload_file_to_folder";
        // this.$refs.refAttachments.folder = "9550010";
        // this.$refs.refAttachments.procedure_search = "LG_SEL_9550010_UPLOAD_IMG";
        // this.$refs.refAttachments.procedure_save = "LG_UPD_9550010_UPLOAD";
        // if (item.column.dataField == "IMAGE_QTY") {
        //   this.$refs.refAttachments.radioGroup = "2";
        // } else {
        //   this.$refs.refAttachments.radioGroup = "1";
        // }
        // this.$refs.refAttachments.isDisTaskResult = this.isDisRequest;
        // this.$refs.refAttachments.isCreateMaster = true;
        // this.$refs.refAttachments.procedure_create_master = "LG_UPD_9550010_TASK";
        // this.$refs.refAttachments.params_create_master = params;



        
        this.attachments.table_name = "TLG_MA_REQ_TASK";
        this.attachments.master_table = "TLG_MA_REQ_TASK";
        this.attachments.master_table_pk = item.data.TLG_MA_REQ_TASK_PK;
      }
    },

    OnRowPrepared2(e) {
      if (e.rowType === "header") {
        e.cellElement.style.textAlign = "center";
      }
    },
    onchangeStatus(value) {
      this.isDisRequest = true;
      this.isDisDecision = true;
      this.isDisTaskResult = true;
      this.isDisCompletion = true;
      (this.isSubRequest = true),
        (this.isCancelRequest = false),
        (this.isSubDecision = true),
        (this.isCancelDecision = true),
        (this.isSubTaskResult = true),
        (this.isCancelTaskResult = true),
        (this.isSubCompletion = true),
        (this.isCancelCompletion = true);

      this.isShowRequest = false;
      this.isShowDecision = false;
      this.isShowTask = false;
      this.isShowCompletion = false;
      switch (value) {
        case 1:
          this.isDisRequest = false;
          this.isSubRequest = false;
          this.isShowRequest = true;
          this.toggleForm = "Request";
          break;
        case 10:
          this.isDisDecision = false;
          this.isSubDecision = false;
          this.isShowTask = false;
          this.isShowDecision = true;
          this.toggleForm = "Decision";
          break;
        case 20:
          this.isDisTaskResult = false;
          this.isSubTaskResult = false;
          this.isShowTask = true;
          this.toggleForm = "Task_Result";
          break;
        case 30:
          this.isDisCompletion = false;
          this.isSubCompletion = false;
          this.isShowCompletion = true;
          this.toggleForm = "Completion";
          break;
        case 40:
          this.isDisCompletion = true;
          this.isSubCompletion = true;
          this.isShowCompletion = true;
          this.toggleForm = "Completion";
          break;
      }
    },

    mappingRequestFile() {
      this.searchTask([this.tlg_ma_req_m_pk, ""]);
    },
    onFileRespon() {
      if (this.tlg_ma_req_m_pk == "" || this.tlg_ma_req_m_pk == null) {
        return;
      }
      // this.$refs.refAttachments.masterPK = this.tlg_ma_req_m_pk;
      // this.$refs.refAttachments.table_name = "TLG_MA_REQ_M_IMG";
      // this.$refs.refAttachments.procedure_upload = "LG_UPD_9550010_RESPON_FILE";
      // this.$refs.refAttachments.folder = "9550010";
      // this.$refs.refAttachments.procedure_search = "LG_SEL_9550010_RESPON_FILE";
      // this.$refs.refAttachments.procedure_save = "LG_UPD_9550010_REQUEST_FILE_2";
      // this.$refs.refAttachments.isDisable = this.isDisCompletion;


      this.attachments.table_name = "TLG_MA_REQ_M_IMG";
      this.attachments.master_table = "TLG_MA_REQ_M_IMG";
      this.attachments.master_table_pk = this.tlg_ma_req_m_pk;

      this.$refs.refAttachments.dialogIsShow = true;
    },
    changedResDate(obj) {
      if (obj.value != null) {
        this.txtResEndDate = obj.value;
      } else {
        this.txtResEndDate = "";
        this.txtResDate = "";
        this.txtResTime = "";
      }
    },
    changedReqDate(obj) {},
    OpenedEndDate() {
      if (this.txtResEndDate == "") {
        this.txtResEndDate = new Date();
      }
    }
  }
};
</script>

<style scoped>
.clsRequestQty :deep() .v-text-field__slot input {
  color: red;
}
</style>
